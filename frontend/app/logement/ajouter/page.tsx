"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  createProperty,
  uploadPropertyImage,
} from "@/lib/propertyActions";
import Image from "next/image";
import Link from "next/link";


const equipments = [
  "Micro-Ondes",
  "Douche italienne",
  "Frigo",
  "WiFi",
  "Parking",
  "Sèche Cheveux",
  "Machine à laver",
  "Cuisine équipée",
  "Télévision",
  "Chambre Séparée",
  "Climatisation",
  "Frigo Américain",
  "Clic-clac",
  "Four",
  "Rangements",
  "Lit",
  "Bouilloire",
  "SDB",
  "Toilettes sèches",
  "Cintres",
  "Baie vitrée",
  "Hotte",
  "Baignoire",
  "Vue Parc",
];

const categories = [
  "Parc",
  "Night Life",
  "Culture",
  "Nature",
  "Touristique",
  "Vue sur mer",
  "Pour les couples",
  "Famille",
  "Forêt",
];

const inputClass =
  "h-10 w-full rounded-md border border-grey-light px-3 text-sm outline-main-red";

const cardClass =
  "rounded-[10px] border border-grey-light bg-white px-4 py-8 md:px-10 lg:px-20";

// Champ de sélection d'une photo.
function PhotoInput({
  id,
  label,
}: {
  id: string;
  label: string;
}) {
  const [fileName, setFileName] = useState("");

  return (
    <div className="flex flex-col gap-2">

      <label htmlFor={id} className="text-sm">
        {label}
      </label>

      <div className="flex items-center gap-2">

        <input
          id={id}
          name={id}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="peer sr-only"
          onChange={(event) =>
            setFileName(event.target.files?.[0]?.name ?? "")
          }
        />

        <div className="flex h-10 min-w-0 flex-1 items-center rounded-md border border-grey-light px-3">
          <span className="truncate text-xs text-grey-dark">
            {fileName}
          </span>
        </div>

        <label
          htmlFor={id}
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md bg-main-red hover:bg-dark-orange peer-focus-visible:outline-2 peer-focus-visible:outline-main-red"
        >
          <Image
            src="/icons/plus.svg"
            alt=""
            width={16}
            height={16}
            className="invert"
          />
        </label>

      </div>
    </div>
  );
}

export default function AddPropertyPage() {
  const [imageCount, setImageCount] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [customCategories, setCustomCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const router = useRouter();

  // Sélectionne ou désélectionne une catégorie.
  function toggleCategory(category: string) {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category]
    );
  }

  // Ajoute une catégorie personnalisée.
  function addCategory() {
    const category = newCategory.trim();

    if (!category) return;

    if ([...categories, ...customCategories].includes(category)) {
      return;
    }

    setCustomCategories((current) => [...current, category]);
    setSelectedCategories((current) => [...current, category]);
    setNewCategory("");
  }

  // Récupère les données du formulaire et crée le logement.
async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  if (pending) return;

  const formData = new FormData(event.currentTarget);

  setPending(true);
  setMessage("");

  try {
    const coverFile = formData.get("cover");

    if (!(coverFile instanceof File) || !coverFile.size) {
      throw new Error("Veuillez ajouter une image de couverture.");
    }

    // Vérifie toutes les images avant de commencer les envois.
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];

    for (const value of formData.values()) {
      if (!(value instanceof File) || value.size === 0) continue;

      if (!allowedTypes.includes(value.type)) {
        throw new Error(`Format non autorisé pour ${value.name} (JPEG, PNG, WebP ou GIF).`);
      }

      if (value.size > 3 * 1024 * 1024) {
        throw new Error(`L'image ${value.name} dépasse 3 Mo.`);
      }
    }

    const cover = await uploadPropertyImage(coverFile);

    const pictures = [cover];

    for (let index = 0; index < imageCount; index++) {
      const file = formData.get(`picture-${index}`);

      if (file instanceof File && file.size > 0) {
        pictures.push(await uploadPropertyImage(file));
      }
    }

    const hostFile = formData.get("hostPicture");

    const hostPicture =
      hostFile instanceof File && hostFile.size > 0
        ? await uploadPropertyImage(hostFile)
        : undefined;

    const slug = await createProperty({
      title: String(formData.get("title")),
      description: String(formData.get("description")),
      location: `${formData.get("postalCode")} ${formData.get("location")}`,
      price_per_night: Number(formData.get("price_per_night")),
      cover,
      pictures,
      equipments: formData.getAll("equipments").map(String),
      tags: selectedCategories,
      hostName: String(formData.get("hostName")),
      hostPicture,
    });

    router.push(`/logement/${slug}`);

  } catch (error) {
    setMessage(
      error instanceof Error ? error.message : "Une erreur est survenue."
    );
  } finally {
    setPending(false);
  }
}

  return (
    <section className="mx-auto w-full max-w-[1160px] px-4 pb-16 pt-10 md:px-6">

      {/* Retour aux annonces */}
      <Link
        href="/#logements"
        className="inline-flex items-center gap-1 rounded-md bg-grey-light px-4 py-2 text-sm text-grey-dark"
      >
        <Image
          src="/icons/arrow-left.svg"
          alt=""
          width={16}
          height={16}
        />
        Retour aux annonces
      </Link>

      <form
        className="mt-10"
        onSubmit={handleSubmit}
        aria-busy={pending}
      >
        <fieldset disabled={pending} className="min-w-0">

        {/* Titre de la page et bouton */}
        <div className="mb-10 flex items-center justify-between gap-4">

          <h1 className="text-lg font-medium md:text-2xl">
            Ajouter une propriété
          </h1>

          <button
            type="submit"
            disabled={pending}
            className="shrink-0 cursor-pointer rounded-[10px] bg-main-red px-6 py-2 text-sm text-white hover:bg-dark-orange disabled:cursor-wait disabled:opacity-60"
          >
            {pending ? "Enregistrement…" : "Ajouter"}
          </button>

        </div>

        {message && (
          <p role="status" className="mb-6 text-sm text-main-red">
            {message}
          </p>
        )}

        {/* Première ligne */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* Informations du logement */}
          <div className={`${cardClass} flex flex-col gap-6 lg:py-20`}>

            <div className="flex flex-col gap-2">

              <label htmlFor="title" className="text-sm">
                Titre de la propriété
              </label>

              <input
                id="title"
                name="title"
                type="text"
                placeholder="Ex : Appartement cosy au cœur de Paris"
                required
                className={inputClass}
              />

            </div>

            <div className="flex flex-col gap-2">

              <label htmlFor="description" className="text-sm">
                Description
              </label>

              <textarea
                id="description"
                name="description"
                rows={5}
                placeholder="Décrivez votre propriété en détail..."
                required
                className="w-full resize-y rounded-md border border-grey-light p-3 text-sm outline-main-red"
              />

            </div>

            <div className="flex flex-col gap-2">

              <label htmlFor="postalCode" className="text-sm">
                Code postal
              </label>

              <input
                id="postalCode"
                name="postalCode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                pattern="[0-9]{5}"
                maxLength={5}
                required
                className={inputClass}
              />

            </div>

            <div className="flex flex-col gap-2">

              <label htmlFor="location" className="text-sm">
                Localisation
              </label>

              <input
                id="location"
                name="location"
                type="text"
                required
                className={inputClass}
              />

            </div>

          </div>

          <div className="grid gap-6">

            {/* Images du logement */}
            <div className={`${cardClass} space-y-5`}>

              <PhotoInput
                id="cover"
                label="Image de couverture"
              />

              {Array.from({ length: imageCount }, (_, index) => (
                <PhotoInput
                  key={index}
                  id={`picture-${index}`}
                  label={`Image du logement${index > 0 ? ` ${index + 1}` : ""}`}
                />
              ))}

              <button
                type="button"
                onClick={() => setImageCount((count) => count + 1)}
                className="cursor-pointer text-sm text-main-red hover:underline"
              >
                + Ajouter une image
              </button>

            </div>

            {/* Informations de l'hôte */}
            <div className={`${cardClass} space-y-6`}>

              <div className="flex flex-col gap-2">

                <label htmlFor="hostName" className="text-sm">
                  Nom de l&apos;hôte
                </label>

                <input
                  id="hostName"
                  name="hostName"
                  type="text"
                  required
                  className={inputClass}
                />

              </div>

              <PhotoInput
                id="hostPicture"
                label="Photo de profil"
              />

              <label
                htmlFor="hostPicture"
                className="block cursor-pointer text-sm text-main-red hover:underline"
              >
                + Ajouter une image
              </label>

            </div>

          </div>
        </div>

        {/* Deuxième ligne */}
        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2">

          {/* Équipements */}
          <div className={`${cardClass} lg:py-20`}>

            <fieldset>

              <legend className="mb-5 text-sm font-medium">
                Équipements
              </legend>

              <div className="grid grid-flow-col grid-rows-12 gap-x-4 gap-y-3">

                {equipments.map((equipment) => (
                  <label
                    key={equipment}
                    className="flex cursor-pointer items-center gap-2 text-xs text-grey-dark"
                  >
                    <input
                      type="checkbox"
                      name="equipments"
                      value={equipment}
                      className="shrink-0 accent-main-red"
                    />

                    {equipment}
                  </label>
                ))}

              </div>

            </fieldset>

          </div>

          <div className="space-y-6">
            {/* Catégories */}
            <div className={`${cardClass} space-y-5 lg:py-16`}>

              <h2 className="text-sm font-medium">
                Catégories
              </h2>

              <div className="flex flex-wrap gap-2">

                {[...categories, ...customCategories].map((category) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={selectedCategories.includes(category)}
                    onClick={() => toggleCategory(category)}
                    className={`cursor-pointer rounded-md px-4 py-2 text-xs ${
                      selectedCategories.includes(category)
                        ? "bg-main-red text-white"
                        : "bg-grey-light text-grey-dark"
                    }`}
                  >
                    {category}
                  </button>
                ))}

              </div>

              <div className="flex flex-col gap-2">

                <label htmlFor="newCategory" className="text-sm">
                  Ajouter une catégorie personnalisée
                </label>

                <div className="flex items-center gap-2">

                  <input
                    id="newCategory"
                    type="text"
                    value={newCategory}
                    onChange={(event) =>
                      setNewCategory(event.target.value)
                    }
                    placeholder="Nouveau tag"
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={addCategory}
                    aria-label="Ajouter la catégorie"
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md bg-main-red hover:bg-dark-orange"
                  >
                    <Image
                      src="/icons/plus.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="invert"
                    />
                  </button>

                </div>

              </div>

              <button
                type="button"
                onClick={addCategory}
                className="cursor-pointer text-sm text-main-red hover:underline"
              >
                + Ajouter un tag
              </button>

            </div>

            {/* Prix du logement */}
            <div className={`${cardClass} space-y-2`}>
              <label htmlFor="price_per_night" className="text-sm">
                Prix par nuit (€)
              </label>

              <input
                id="price_per_night"
                name="price_per_night"
                type="number"
                min={1}
                step={1}
                placeholder="Ex : 120"
                required
                className={inputClass}
              />
            </div>
          </div>
        </div>
        </fieldset>
      </form>
    </section>
  );
}
