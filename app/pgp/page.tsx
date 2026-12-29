import { useConfig } from "@/lib/useConfig";
import MainLayout from "../main";
import publicKeyBytes from "@/public/public.asc";
import Link from "next/link";
import { Contacts } from "../cv/Contacts";
import { SelectAllTextarea } from "./SelectAllTextarea";

const publicKey = new TextDecoder().decode(publicKeyBytes);
export default async function Home() {
  const cv = await useConfig();

  return (
    <MainLayout
      hello={
        <>
          <div className="font-bold text-4xl mb-2">
            <h1>PGP Public key</h1>
          </div>
        </>
      }
      sidebar={
        <div>
          <Contacts />
        </div>
      }
      main={
        <div>
          <p className="mb-4">
            <Link
              href={`https://keys.openpgp.org/search?q=${cv.personal.email}`}
            >
              Key on keys.openpgp.org
            </Link>
          </p>
          <SelectAllTextarea
            value={publicKey}
            className="w-full font-mono text-sm break-all resize-none bg-transparent outline-none"
          />
        </div>
      }
    />
  );
}
