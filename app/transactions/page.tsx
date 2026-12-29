import TransactionsListCard from './TransactionsListCard'
import Verify from '../../components/icons/Verify.png'
import AUSF from '../../components/icons/AUSF.png'
import Correction from '../../components/icons/Correction.png'
import Court from '../../components/icons/Court.png'
import CTC from '../../components/icons/CTC.png'
import WWW from '../../components/icons/world-wide-web.png'

export default function page() {
  const data = [
    {
      title: "VERIFICATION OF BIRTH, DEATH OR MARRIAGE",
      description: "Verification of civil registry records (online and walk-in).",
      link: "https://elgu-city-of-bislig-surigao-del-sur.e.gov.ph/",
      icon: Verify
    },{
      title: "CERTIFIED TRUE COPY and CERTIFIED MACHINE COPY",
      description: "Issuance of local certified copies of civil registry documents.",
      link: "https://elgu-city-of-bislig-surigao-del-sur.e.gov.ph/",
      icon: CTC
    },{
      title: "ACKNOWLEGEMENT OF THE FATHER and LEGITIMATION",
      description: "(Walk - in Only) Standard and premium acknowledgment and legitimation services.",
      icon: AUSF
    },{
      title: "CORRECTION OF ENTRIES",
      description: "(Walk - in Only) Correction of civil registry entries, regardless of place of birth.",
      icon: Correction
    },
    {
      title: "COURT ORDER / DECREE",
      description: "(Walk - in Only) Processing of court orders and decrees for civil registry records.",
      icon: Court
    },
    {
      title: "PSA Copy",
      description: "Online ordering of PSA birth, marriage, death certificates, CENOMAR, and CENODEATH with delivery options.",
      link: "https://psahelpline.ph/",
      icon: WWW
    },
  ]
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-auto my-auto p-5'>
      {data.map((t,i) => (
        <TransactionsListCard key={i} {...t} />
      ))}
    </div>
  )
}
