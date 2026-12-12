import ActivateAccess, { type ActivationParams } from "./ActivateAccess"

export default async function ActivateBusinessAccess({
  searchParams,
}: { searchParams: Promise<ActivationParams> }) {
  return <ActivateAccess params={await searchParams} destination="business" />
}
