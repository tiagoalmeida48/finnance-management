import { PieChart, ShieldCheck, Wallet } from 'lucide-react';
import { Brand } from '@/shared/components/ui';

const highlights = [
  { icon: Wallet, text: 'Saldos, faturas e limites num só lugar' },
  { icon: PieChart, text: 'Receitas e despesas por categoria, sempre atualizadas' },
  { icon: ShieldCheck, text: 'Autenticação protegida e privacidade em primeiro lugar' },
];

const networkPaths = [
  'M90 110 L210 80 L300 170 L235 290 L120 250 Z',
  'M300 170 L430 120 L520 220 L470 340 L350 300 Z',
  'M235 290 L350 300 L320 430 L190 470 L120 250',
  'M470 340 L560 430 L500 540 L370 520 L320 430',
];

const networkNodes = [
  [90, 110, 5],
  [210, 80, 7],
  [300, 170, 6],
  [430, 120, 5],
  [520, 220, 7],
  [235, 290, 6],
  [350, 300, 8],
  [470, 340, 6],
  [120, 250, 5],
  [320, 430, 7],
  [190, 470, 5],
  [560, 430, 6],
  [500, 540, 5],
  [370, 520, 6],
];

export function AuthBrandPanel() {
  return (
    <section className="bg-brand relative hidden flex-col justify-between gap-10 overflow-hidden px-[72px] py-16 text-white lg:flex">
      <svg
        viewBox="0 0 600 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.22]"
      >
        <g stroke="white" strokeWidth="1.2">
          {networkPaths.map((path) => (
            <path key={path} d={path} />
          ))}
        </g>
        <g fill="white">
          {networkNodes.map(([cx, cy, r]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
          ))}
        </g>
      </svg>

      <div className="relative">
        <Brand inverted />
      </div>

      <div className="relative max-w-[420px]">
        <h2 className="text-display">Suas finanças, organizadas e sob controle.</h2>
        <p className="mt-[18px] text-base leading-[1.65] text-white/85">
          Acompanhe contas, cartões, receitas e despesas com uma visão clara do seu dinheiro.
        </p>
        <ul className="mt-[30px] flex flex-col gap-3.5">
          {highlights.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 font-medium text-white/90">
              <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] bg-white/15">
                <Icon size={16} strokeWidth={1.75} aria-hidden />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>

      <p className="relative">© 2026 Finnance · Gestão Financeira Pessoal</p>
    </section>
  );
}
