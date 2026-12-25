"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";

type Contact = {
  name: string;
  title: string;
  picture: string | null;
};

export default function Messaging({
  contact,
  userPicture,
  userName,
}: {
  contact: Contact | null;
  userPicture: string | null;
  userName: string;
}) {
  const [messages, setMessages] = useState<{ content: string; time: string }[]>([]);
  const [message, setMessage] = useState("");
  const [showConversation, setShowConversation] = useState(Boolean(contact));

  // Affiche le message localement, sans stockage persistant.
  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!message.trim() || !contact) return;

    const time = new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        });

        setMessages((current) => [
        ...current,
        { content: message.trim(), time },
        ]);
        setMessage("");
    }

  return (
    <section className="mx-auto my-10 w-full max-w-[1160px] px-4">

      <div className="grid min-h-[650px] overflow-hidden rounded-[10px] bg-white md:grid-cols-[35%_65%]">

        {/* Liste des conversations */}
        <aside
          className={`p-5 md:block ${
            showConversation ? "hidden" : "block"
          }`}
        >
          <Link
            href="/"
            className="inline-block rounded-md bg-grey-light px-4 py-2 text-sm"
          >
            ← Retour
          </Link>

          <h1 className="mb-6 mt-8 text-2xl font-medium">
            Messages
          </h1>

          {contact ? (
            <button
              type="button"
              onClick={() => setShowConversation(true)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-md p-3 text-left hover:bg-light-orange"
            >
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-grey-light">
                {contact.picture ? (
                  <Image
                    src={contact.picture}
                    alt={contact.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                ) : (
                  contact.name.charAt(0)
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">
                  {contact.name}
                </p>

                <p className="truncate text-xs text-grey-dark">
                  {messages.at(-1)?.content ?? contact.title}
                </p>
              </div>
            </button>
          ) : (
            <p className="text-sm text-grey-dark">
              Aucune conversation pour le moment.
            </p>
          )}
        </aside>

        {/* Conversation */}
        <div
          className={`flex min-w-0 flex-col bg-light-orange p-5 md:flex ${
            showConversation ? "flex" : "hidden"
          }`}
        >
          <button
            type="button"
            onClick={() => setShowConversation(false)}
            className="mb-6 self-start rounded-md bg-grey-light px-4 py-2 text-sm md:hidden"
          >
            ← Retour
          </button>

          {contact ? (
            <>
              <div className="mb-6 border-b border-grey-light pb-4">
                <h2 className="font-medium">{contact.name}</h2>

                <p className="text-xs text-grey-dark">
                  {contact.title}
                </p>
              </div>

              <div
                role="log"
                className="flex max-h-[480px] flex-1 flex-col gap-6 overflow-y-auto"
              >
                {messages.length === 0 && (
                  <p className="text-sm text-grey-dark">
                    Commencez la conversation.
                  </p>
                )}

                {messages.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-start justify-end gap-2"
                    >
                        <div className="max-w-[75%]">

                        <p className="mb-1 text-right text-[10px] text-grey-dark">
                            Vous • {item.time}
                        </p>

                        <p className="whitespace-pre-wrap break-words rounded-2xl bg-main-red px-4 py-3 text-sm text-white">
                            {item.content}
                        </p>

                        </div>

                        <div className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-md bg-grey-light">
                          {userPicture ? (
                            <Image
                              src={userPicture}
                              alt={userName}
                              fill
                              sizes="32px"
                              className="object-cover"
                            />
                          ) : (
                            <span className="text-xs">
                              {userName.charAt(0)}
                            </span>
                          )}
                        </div>
                    </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-grey-dark">
                Mode démonstration : messages non transmis.
              </p>

              {/* Saisie du message */}
              <form
                onSubmit={sendMessage}
                className="mt-3 flex items-center gap-3 border-t border-grey-light pt-4"
              >
                <input
                  type="text"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Envoyer un message"
                  aria-label="Message"
                  maxLength={2000}
                  className="flex-1 rounded-md bg-white px-4 py-3 text-sm outline-main-red"
                />

                <button
                  type="submit"
                  disabled={!message.trim()}
                  aria-label="Envoyer le message"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md bg-main-red hover:bg-dark-orange disabled:opacity-50"
                >
                  <Image
                    src="/icons/arrow-up.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                </button>
              </form>
            </>
          ) : (
            <div className="m-auto text-center text-sm text-grey-dark">
              Contactez un propriétaire depuis une annonce.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
