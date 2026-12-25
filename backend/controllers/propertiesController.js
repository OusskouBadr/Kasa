const {
  listProperties,
  getPropertyDetails,
  createProperty,
  updateProperty,
  deleteProperty,
  getPropertyOwnerId,
} = require('../services/propertiesService');

function statusFromError(e) {
  if (e && e.status) return e.status;
  if (e && e.message && /(UNIQUE|PRIMARY KEY)/i.test(e.message)) return 409;
  return 500;
}

// Vérifie si l'utilisateur peut gérer ce logement.
async function checkOwnership(db, propertyId, user) {
  const ownerId = await getPropertyOwnerId(db, propertyId);

  if (ownerId === null) {
    throw Object.assign(new Error('Property not found'), {
      status: 404
    });
  }

  if (user.role !== 'admin' && ownerId !== user.id) {
    throw Object.assign(new Error('Forbidden'), {
      status: 403
    });
  }
}

async function list(req, res) {
  const db = req.app.locals.db;
  try {
    const rows = await listProperties(db);
    res.json(rows);
  } catch (e) {
    res.status(statusFromError(e)).json({ error: e.message });
  }
}

async function getById(req, res) {
  const db = req.app.locals.db;
  try {
    const prop = await getPropertyDetails(db, req.params.id);
    if (!prop) return res.status(404).json({ error: 'Property not found' });
    res.json(prop);
  } catch (e) {
    res.status(statusFromError(e)).json({ error: e.message });
  }
}

async function create(req, res) {
  const db = req.app.locals.db;
  try {
    const created = await createProperty(db, {
      ...req.body,
      host_id: req.user.id
    });
    res.status(201).json(created);
  } catch (e) {
    const code = statusFromError(e);
    // Map message for validation consistency
    let msg = e.message;
    if (code === 409) msg = 'Property with same id already exists';
    if (msg === 'title is required') return res.status(400).json({ error: msg });
    if (msg.startsWith('host_id')) return res.status(400).json({ error: msg });
    res.status(code).json({ error: msg });
  }
}

async function update(req, res) {
  const db = req.app.locals.db;

  try {
    await checkOwnership(db, req.params.id, req.user);

    const changes = { ...req.body };

    // Un propriétaire ne peut pas transférer son logement.
    if (req.user.role !== 'admin') {
      delete changes.host_id;
    }

    const updated = await updateProperty(db, req.params.id, changes);

    res.json(updated);
  } catch (e) {
    res.status(statusFromError(e)).json({ error: e.message });
  }
}

async function remove(req, res) {
  const db = req.app.locals.db;

  try {
    await checkOwnership(db, req.params.id, req.user);

    await deleteProperty(db, req.params.id);

    res.status(204).end();
  } catch (e) {
    res.status(statusFromError(e)).json({ error: e.message });
  }
}

module.exports = {
  list,
  getById,
  create,
  update,
  remove,
};
