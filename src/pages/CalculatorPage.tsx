import { Breadcrumbs } from '../components/Breadcrumbs';
import { SolarCalculator } from '../components/SolarCalculator';
import { FinalCtaSection } from '../components/FinalCtaSection';

export function CalculatorPage() {
  return (
    <div>
      <section className="bg-[#F8F7F2] border-b border-[#202720]/10 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Solar Savings Calculator', path: '/calculator' },
            ]}
          />
          <p className="text-xs font-medium text-[#C6A15B] mb-3">Interactive Solar Sizing & Economics</p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-medium tracking-tight text-[#202720] max-w-3xl">
            Solar Savings Calculator
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#525B52] max-w-2xl">
            Estimate suitable solar plant capacity (kW), expected monthly electricity generation, indicative installation investment, and estimated payback period across Indian regions or international currencies.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-18 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <SolarCalculator />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#202720]/10">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720]">
                How Capacity Is Estimated
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525B52]">
                We divide your monthly electricity bill by your tariff to approximate monthly unit consumption (kWh), then match a kW capacity calibrated to your region’s indicative daily solar yield while checking shadow-free roof limits (~90 sq. ft. per kW).
              </p>
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720]">
                Why Fixed Charges Remain
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525B52]">
                Even when solar offsets 90%+ of variable energy units via net metering, distribution utilities typically continue billing fixed sanctioned-load charges and meter rentals. Our calculator reflects a conservative cap.
              </p>
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720]">
                Not a Binding Quotation
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525B52]">
                Actual turnkey pricing varies with module choice (DCR vs. Non-DCR, TOPCon vs. Mono-PERC), elevated structure height, battery inclusion, and site electrical scope. Always rely on a physical engineering survey for final figures.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
}
