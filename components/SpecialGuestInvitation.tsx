import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Sparkles } from "lucide-react"

type Guest = {
  name: string
  title?: string
}

type Info = {
  date: string
  time: string
  venue: string
  address: string
  graduateName: string
  mapLink: string
}

export default function SpecialGuestInvitation({ guest, info, message, guestImage }: { guest: Guest; info: Info; message: string; guestImage: string }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-900 flex items-center justify-center">
      <div className="w-full max-w-6xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-5"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-300/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex-1 flex flex-col">
          <header className="flex justify-between items-center p-6 md:p-8">
            <Link href="/graduation" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Quay lại</span>
            </Link>
            <div className="relative h-16 w-16">
              <Image src="/images/logotruong.jpg" alt="Logo" fill className="object-contain opacity-90" />
            </div>
          </header>

          <main className="flex-1 flex flex-col justify-center container mx-auto px-4 py-12">
            <div className="text-center mb-12">
              <div className="flex justify-center mb-4">
                <Sparkles className="w-12 h-12 text-yellow-300" />
              </div>
              <h1 className="font-greatVibes text-5xl md:text-7xl text-white mb-4">Thiệp Mời Đặc Biệt</h1>
              <p className="text-blue-100 text-xl md:text-2xl">Kính gửi {guest.title}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="flex flex-col items-center">
                <div className="relative w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-yellow-300/50 mb-4">
                  <Image src="/images/main.jpg" alt={info.graduateName} fill className="object-cover object-center" />
                </div>
                <p className="text-white font-bold text-xl">{info.graduateName}</p>
                <p className="text-blue-200">Người tốt nghiệp</p>
              </div>

              <div className="flex flex-col items-center">
                <div className="relative w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-yellow-300/50 mb-4">
                  <Image src={guestImage || "/placeholder.svg"} alt={guest.name} fill className="object-cover object-top" />
                </div>
                <p className="text-white font-bold text-xl">{guest.name}</p>
                <p className="text-blue-200">{guest.title}</p>
              </div>
            </div>

            <div className="w-full flex items-center justify-center">
              <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border-4 border-yellow-300/30 max-w-3xl w-full">
                <div className="space-y-6 text-gray-800">
                  <p className="text-lg md:text-xl leading-relaxed">
                    <span className="font-bold text-blue-700">{guest.name}</span> kính mến,
                  </p>
                  <p className="text-base md:text-lg leading-relaxed whitespace-pre-line">{message}</p>
                  <div className="pt-6 space-y-4 border-t-2 border-blue-200">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-blue-700">Ngày:</span>
                      <span>{info.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-blue-700">Thời gian:</span>
                      <span>{info.time}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="font-bold text-blue-700 flex-shrink-0">Địa điểm:</span>
                      <span>
                        {info.venue}, {info.address}
                      </span>
                    </div>
                  </div>
                  <div className="pt-6 text-right">
                    <p className="text-gray-600">Trân trọng,</p>
                    <p className="font-greatVibes text-3xl text-blue-700 mt-2">{info.graduateName}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-12">
              <Link href={info.mapLink} target="_blank" rel="noopener noreferrer" className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold px-10 py-4 rounded-full shadow-xl transition-all hover:scale-105 text-lg">
                Xem bản đồ
              </Link>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}