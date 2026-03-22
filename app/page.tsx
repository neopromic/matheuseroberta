'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';


const mensagensCarinhosas = [
  "Roberta, você é a razão dos meus sorrisos mais genuínos. Cada momento ao seu lado é um presente que eu nunca quero parar de receber.",
  "Desde que você entrou na minha vida, tudo ganhou mais cor, mais sentido, mais brilho. Você é minha luz favorita.",
  "Eu me apaixono por você todos os dias, de novo e de novo. Seu sorriso, seu jeito, sua alma... tudo em você me faz querer ser melhor.",
  "Não existe ninguém no mundo inteiro que me faça sentir o que você me faz sentir. Isso é único, isso é você, isso é nós.",
  "Você não é só o meu amor, você é o meu lar. O lugar onde eu sei que sempre vou ser bem-vindo, aceito e querido.",
  "Cada detalhe seu me fascina. Cada palavra sua me acalma. Cada olhar seu me faz sentir que estou no lugar certo.",
  "Eu escolho você. Hoje, amanhã e todos os dias que vierem. Porque com você, a vida é muito mais bonita.",
  "Sua risada é minha melodia favorita. Seu abraço é meu lugar seguro. Seu amor é tudo que eu sempre quis.",
  "Roberta, você me ensinou que o amor de verdade não precisa ser perfeito, precisa ser verdadeiro. E o que sinto por você é a coisa mais real da minha vida.",
  "Não preciso de nada além de você do meu lado. Você é minha completeness, minha paz, minha tudo.",
  "Olhando pra você, eu vejo meu futuro. Um futuro bonito, cheio de amor, de cumplicidade e de momentos únicos ao seu lado.",
  "Você é a resposta que eu nunca sabia que estava procurando. A peça que faltava para o meu quebra-cabeça.",
  "Cada beijo seu é uma promessa de felicidade. Cada carinho é uma certeza de que eu não te mereço, mas vou lutar por você todos os dias.",
  "Minhas palavras não são suficientes para descrever o que sinto por você. Mas saiba que meu coração é seu, inteiramente seu.",
  "Você me faz acreditar em finais felizes. Com você, cada dia é um novo capítulo da nossa história de amor.",
  "Roberta, obrigado por me aceitar como eu sou. Com você, eu posso ser simplesmente o Matheus, e isso é libertador.",
  "O mundo pode ser caótico lá fora, mas quando estou com você, tudo encontra seu lugar. Você é minha calma no meio da tempestade.",
  "Eu não quero só um amor bonito. Eu quero o nosso amor. O nosso complexo, o nosso intenso, o nosso inesquecível.",
];

const coracoes = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 5,
  duration: 3 + Math.random() * 4,
  size: 10 + Math.random() * 20,
}));

export default function PedidoDeNamoro() {
  const [resposta, setResposta] = useState<'sim' | null>(null);
  const [mostrarMensagens, setMostrarMensagens] = useState(false);
  const [mensagemIndex, setMensagemIndex] = useState(0);

  useEffect(() => {
    if (mostrarMensagens) {
      const interval = setInterval(() => {
        setMensagemIndex((prev) => (prev + 1) % mensagensCarinhosas.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [mostrarMensagens]);

  const aceitar = () => {
    setResposta('sim');
    setTimeout(() => setMostrarMensagens(true), 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-red-100 overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {coracoes.map((coracao) => (
          <div
            key={coracao.id}
            className="absolute text-red-400 animate-bounce opacity-60"
            style={{
              left: `${coracao.left}%`,
              top: '-50px',
              animationDelay: `${coracao.delay}s`,
              animationDuration: `${coracao.duration}s`,
              fontSize: `${coracao.size}px`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        {!resposta ? (
          <div className="text-center max-w-2xl mx-auto animate-fade-in">
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-pink-400 to-red-500 flex items-center justify-center shadow-2xl">
                <span className="text-6xl">💕</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-600 mb-4">
                Oi, minha Roberta...
              </h1>
              
              <div className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed">
                <p>
                  Eu sei que nosso começo foi diferente, talvez um pouco bagunçado... 
                  Mas agora eu quero fazer tudo certo.
                </p>
                <p>
                  Eu quero que você saiba o quanto você é importante pra mim. 
                  O quanto cada momento ao seu lado me faz sentir completo.
                </p>
                <p className="font-semibold text-pink-600 text-2xl">
                  E eu quero muito, muito mesmo, ter você ao meu lado...
                </p>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-pink-200">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Roberta, você quer namorar comigo? 💝
              </h2>
              
              <p className="text-gray-600 mb-8 italic">
                Dessa vez, quero fazer certinho... com todo o meu amor, todo o meu carinho, e toda a certeza que tenho de que você é a pessoa certa pra mim.
              </p>

              <button
                onClick={aceitar}
                className="px-12 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 animate-pulse"
              >
                Sim, eu quero! 💕
              </button>
            </div>

            <div className="mt-8 flex justify-center gap-4">
              <div className="bg-white/60 backdrop-blur rounded-2xl p-4 shadow-lg">
                <div className="flex gap-2">
                  <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-pink-300 shadow-lg">
                    <Image
                      alt="Foto 1"
                      src="/WhatsApp Image 2026-03-22 at 09.10.30.jpeg"
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-pink-300 shadow-lg">
                    <Image
                      alt="Foto 2"
                      src="/WhatsApp Image 2026-03-22 at 09.12.12.jpeg"
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-pink-300 shadow-lg">
                    <Image
                      alt="Foto 3"
                      src="/WhatsApp Image 2026-03-22 at 09.13.12.jpeg"
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-3 text-center font-medium">Nossos momentos 💕</p>
              </div>
            </div>
          </div>
        ) : resposta === 'sim' ? (
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <div className="mb-12">
              <div className="text-8xl mb-6 animate-bounce">🎉💕🎉</div>
              <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-600 mb-4">
                OBAA, ROBERTA!!!
              </h1>
              <p className="text-2xl md:text-3xl text-gray-700">
                Agora você é minha namorada! Eu sou o homem mais feliz do mundo! 🥰
              </p>
            </div>

            {mostrarMensagens && (
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-pink-200 mb-8 animate-slide-up">
                <h3 className="text-2xl font-bold text-pink-600 mb-6 flex items-center justify-center gap-2">
                  <span>💌</span> Mensagens de Amor <span>💌</span>
                </h3>
                
                <div className="min-h-32 flex items-center justify-center">
                  <p className="text-xl md:text-2xl text-gray-700 italic leading-relaxed animate-fade-in-out">
                    &ldquo;{mensagensCarinhosas[mensagemIndex]}&rdquo;
                  </p>
                </div>
                
                <div className="mt-6 flex justify-center gap-2">
                  {mensagensCarinhosas.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setMensagemIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === mensagemIndex ? 'bg-pink-500 scale-125' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-xl border border-pink-200">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-4xl">
                  👨‍❤️‍👨
                </div>
                <h4 className="font-bold text-lg text-gray-800">Matheus</h4>
                <p className="text-gray-600 text-sm">Seu namorado sortudo 💪</p>
              </div>

              <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-xl border border-pink-200">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-4xl">
                  💕
                </div>
                <h4 className="font-bold text-lg text-gray-800">Notre Amor</h4>
                <p className="text-gray-600 text-sm">Começou de verdade! ✨</p>
              </div>

              <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-xl border border-pink-200">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-400 to-red-500 flex items-center justify-center text-4xl">
                  👩
                </div>
                <h4 className="font-bold text-lg text-gray-800">Roberta</h4>
                <p className="text-gray-600 text-sm">Minha namorada linda! 😍</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 rounded-3xl p-8 shadow-2xl">
              <p className="text-white text-2xl md:text-3xl font-bold mb-4">
                Eu te amo, Roberta! 💕
              </p>
              <p className="text-white/90 text-lg">
                Prometo cuidar do seu coração com todo o carinho do mundo. 
                Você merece todo o amor que eu posso dar e muito mais!
              </p>
              <div className="mt-4 text-4xl">
                💖💖💖💖💖
              </div>
            </div>

            <p className="mt-8 text-gray-500 italic">
              Com todo meu amor, do seu Matheus 💘
            </p>
          </div>
        ) : null}
      </div>

      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-out {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 1s ease-out;
        }
        .animate-fade-in-out {
          animation: fade-in-out 2s ease-in-out;
        }
      `}</style>
    </div>
  );
}
