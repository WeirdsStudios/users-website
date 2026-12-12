import ActivateAccess, { type ActivationParams } from "../../activar/ActivateAccess"

export default async function ActivateQuoteAccess({
  searchParams,
}: { searchParams: Promise<ActivationParams> }) {
  return <ActivateAccess params={await searchParams} destination="dossier" />
}
