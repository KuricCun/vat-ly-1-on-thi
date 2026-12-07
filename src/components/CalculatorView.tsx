import React, { useState } from 'react';
import { Flame, Zap, Magnet } from 'lucide-react';
import { MathBlock } from './MathText';

export const CalculatorView: React.FC = () => {
  // 1. Carnot & Ideal Gas
  const [tHotC, setTHotC] = useState(327);
  const [tColdC, setTColdC] = useState(27);
  const [qHot, setQHot] = useState(2000);

  const T1 = tHotC + 273;
  const T2 = tColdC + 273;
  const validCarnot = T1 > T2 && T2 > 0;
  const eta = validCarnot ? 1 - T2 / T1 : 0;
  const workOut = validCarnot ? eta * qHot : 0;
  const copFridge = validCarnot ? T2 / (T1 - T2) : 0;
  const copPump = validCarnot ? T1 / (T1 - T2) : 0;

  // 2. Electrostatics (Coulomb & Concentric spheres)
  const [q1Micro, setQ1Micro] = useState(4);
  const [q2Micro, setQ2Micro] = useState(-6);
  const [distCm, setDistCm] = useState(10);

  const rM = Math.max(0.001, distCm / 100);
  const k = 9e9;
  const forceN = (k * Math.abs(q1Micro * 1e-6 * q2Micro * 1e-6)) / (rM * rM);
  const potentialEnergyJ = (k * (q1Micro * 1e-6) * (q2Micro * 1e-6)) / rM;
  const qAfterTouch = (q1Micro + q2Micro) / 2;
  const forceAfterTouch = (k * Math.pow(qAfterTouch * 1e-6, 2)) / (rM * rM);

  // 3. Magnetism (Lorentz & Cyclotron)
  const [particle, setParticle] = useState<'electron' | 'proton' | 'alpha'>('proton');
  const [uAccel, setUAccel] = useState(2000);
  const [bField, setBField] = useState(0.1);

  const pData = {
    electron: { m: 9.1e-31, q: 1.6e-19, label: 'Electron' },
    proton: { m: 1.67e-27, q: 1.6e-19, label: 'Proton' },
    alpha: { m: 4 * 1.67e-27, q: 2 * 1.6e-19, label: 'Hạt Alpha (α)' },
  }[particle];

  const vSpeed = uAccel > 0 ? Math.sqrt((2 * pData.q * uAccel) / pData.m) : 0;
  const radiusM = bField > 0 ? (pData.m * vSpeed) / (pData.q * bField) : 0;
  const periodS = bField > 0 ? (2 * Math.PI * pData.m) / (pData.q * bField) : 0;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
        <h1 className="text-xl font-extrabold text-stone-900 dark:text-stone-100">
          Máy Tính Kiểm Chứng Công Thức Vật Lý 1
        </h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          Nhập số liệu từ đề bài để kiểm tra nhanh kết quả và hiểu trực quan sự thay đổi của các đại
          lượng.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* 1. Carnot */}
        <section className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
          <div>
            <div className="flex items-center gap-2 text-amber-800 dark:text-amber-400">
              <Flame className="h-5 w-5" />
              <h2 className="text-base font-bold">Chu trình Carnot &amp; Máy nhiệt</h2>
            </div>
            <div className="my-2 text-xs text-stone-500">
              <MathBlock latex="\\eta = 1 - \\frac{T_2}{T_1},\\ \\varepsilon = \\frac{T_2}{T_1-T_2},\\ K = \\frac{T_1}{T_1-T_2}" />
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <label className="block">
                <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                  Nguồn nóng t₁ (°C) → {T1} K
                </span>
                <input
                  type="number"
                  value={tHotC}
                  onChange={(e) => setTHotC(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-1.5 font-mono text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                  Nguồn lạnh t₂ (°C) → {T2} K
                </span>
                <input
                  type="number"
                  value={tColdC}
                  onChange={(e) => setTColdC(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-1.5 font-mono text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                  Nhiệt nhận Q₁ (J)
                </span>
                <input
                  type="number"
                  value={qHot}
                  onChange={(e) => setQHot(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-1.5 font-mono text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </label>
            </div>
          </div>

          <div className="mt-5 space-y-2 rounded-lg bg-amber-50/80 p-3.5 text-xs dark:bg-stone-800/80">
            {!validCarnot ? (
              <p className="font-semibold text-rose-600">Yêu cầu t₁ &gt; t₂ và T₂ &gt; 0 K.</p>
            ) : (
              <>
                <div className="flex justify-between">
                  <span>Hiệu suất Carnot η:</span>
                  <strong className="font-mono text-amber-900 dark:text-amber-300">
                    {(eta * 100).toFixed(2)}%
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Công sinh ra A:</span>
                  <strong className="font-mono">{workOut.toFixed(1)} J</strong>
                </div>
                <div className="flex justify-between">
                  <span>Hệ số làm lạnh ε (tủ lạnh):</span>
                  <strong className="font-mono">{copFridge.toFixed(2)}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Hệ số bơm nhiệt K (sưởi):</span>
                  <strong className="font-mono">{copPump.toFixed(2)}</strong>
                </div>
              </>
            )}
          </div>
        </section>

        {/* 2. Electrostatics */}
        <section className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
          <div>
            <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400">
              <Zap className="h-5 w-5" />
              <h2 className="text-base font-bold">Coulomb &amp; Tiếp xúc 2 quả cầu</h2>
            </div>
            <div className="my-2 text-xs text-stone-500">
              <MathBlock latex="F = k\\frac{|q_1 q_2|}{r^2},\\ q' = \\frac{q_1 + q_2}{2}" />
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <label className="block">
                <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                  Điện tích q₁ (μC)
                </span>
                <input
                  type="number"
                  step="0.5"
                  value={q1Micro}
                  onChange={(e) => setQ1Micro(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-1.5 font-mono text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                  Điện tích q₂ (μC)
                </span>
                <input
                  type="number"
                  step="0.5"
                  value={q2Micro}
                  onChange={(e) => setQ2Micro(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-1.5 font-mono text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                  Khoảng cách r (cm)
                </span>
                <input
                  type="number"
                  min="0.1"
                  value={distCm}
                  onChange={(e) => setDistCm(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-1.5 font-mono text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </label>
            </div>
          </div>

          <div className="mt-5 space-y-2 rounded-lg bg-sky-50/80 p-3.5 text-xs dark:bg-stone-800/80">
            <div className="flex justify-between">
              <span>Lực ban đầu F:</span>
              <strong className="font-mono text-sky-900 dark:text-sky-300">
                {forceN.toFixed(2)} N ({q1Micro * q2Micro < 0 ? 'hút' : q1Micro * q2Micro > 0 ? 'đẩy' : '0'})
              </strong>
            </div>
            <div className="flex justify-between">
              <span>Thế năng tương tác W:</span>
              <strong className="font-mono">{potentialEnergyJ.toFixed(3)} J</strong>
            </div>
            <div className="flex justify-between">
              <span>Sau tiếp xúc q&apos;:</span>
              <strong className="font-mono">{qAfterTouch.toFixed(2)} μC</strong>
            </div>
            <div className="flex justify-between">
              <span>Lực sau tiếp xúc F&apos;:</span>
              <strong className="font-mono">
                {forceAfterTouch.toFixed(2)} N {forceAfterTouch > 0 ? '(đẩy)' : ''}
              </strong>
            </div>
          </div>
        </section>

        {/* 3. Magnetism */}
        <section className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
          <div>
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <Magnet className="h-5 w-5" />
              <h2 className="text-base font-bold">Hạt trong Từ trường &amp; Cyclotron</h2>
            </div>
            <div className="my-2 text-xs text-stone-500">
              <MathBlock latex="R = \\frac{1}{B}\\sqrt{\\frac{2mU}{|q|}},\\ T = \\frac{2\\pi m}{|q|B}" />
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <label className="block">
                <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                  Loại hạt mang điện
                </span>
                <select
                  value={particle}
                  onChange={(e) => setParticle(e.target.value as 'electron' | 'proton' | 'alpha')}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-1.5 text-sm dark:border-stone-700 dark:bg-stone-800"
                >
                  <option value="electron">Electron (mₑ, -e)</option>
                  <option value="proton">Proton (mₚ, +e)</option>
                  <option value="alpha">Hạt Alpha (4mₚ, +2e)</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                  Hiệu điện thế tăng tốc U (V)
                </span>
                <input
                  type="number"
                  min="1"
                  value={uAccel}
                  onChange={(e) => setUAccel(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-1.5 font-mono text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                  Cảm ứng từ đều B (T)
                </span>
                <input
                  type="number"
                  step="0.01"
                  min="0.0001"
                  value={bField}
                  onChange={(e) => setBField(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-1.5 font-mono text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </label>
            </div>
          </div>

          <div className="mt-5 space-y-2 rounded-lg bg-emerald-50/80 p-3.5 text-xs dark:bg-stone-800/80">
            <div className="flex justify-between">
              <span>Vận tốc hạt v:</span>
              <strong className="font-mono text-emerald-900 dark:text-emerald-300">
                {vSpeed.toExponential(2)} m/s
              </strong>
            </div>
            <div className="flex justify-between">
              <span>Bán kính quỹ đạo R:</span>
              <strong className="font-mono">{(radiusM * 100).toFixed(2)} cm</strong>
            </div>
            <div className="flex justify-between">
              <span>Chu kỳ quay T:</span>
              <strong className="font-mono">{periodS.toExponential(2)} s</strong>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
