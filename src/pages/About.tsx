import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, CheckCircle, ExternalLink, Database, Star } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen tactical-bg">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Back navigation */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-mono uppercase tracking-wider">Back to Map</span>
        </Link>

        {/* Header */}
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">About GiveMap</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Helping you discover where your donations can make the greatest impact, 
            with transparency and trust at the core of everything we do.
          </p>
        </header>

        {/* Mission Section */}
        <section className="tactical-panel p-6 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Our Mission
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            GiveMap exists to bridge the gap between generous donors and the communities 
            that need help most. We believe that informed giving leads to greater impact, 
            so we combine real-world data with verified organizations to show you exactly 
            where your support can change lives.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Unlike traditional charity directories, we focus on <strong className="text-foreground">need-based discovery</strong>—helping 
            you find underserved regions and causes that might otherwise be overlooked.
          </p>
        </section>

        {/* Vetting Process Section */}
        <section className="tactical-panel p-6 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            How We Vet Organizations
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Every organization featured on GiveMap meets strict criteria to ensure your 
            donations are used effectively and transparently.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-mono text-primary">1</span>
              </div>
              <div>
                <h3 className="font-medium text-foreground">Legal Registration</h3>
                <p className="text-sm text-muted-foreground">
                  Must be a registered 501(c)(3) nonprofit in the US, or equivalent legal 
                  charity status in their home country.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-mono text-primary">2</span>
              </div>
              <div>
                <h3 className="font-medium text-foreground">Financial Transparency</h3>
                <p className="text-sm text-muted-foreground">
                  Public annual reports and audited financial statements are required. 
                  We look for organizations where at least 75% of funds go directly to programs.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-mono text-primary">3</span>
              </div>
              <div>
                <h3 className="font-medium text-foreground">Third-Party Ratings</h3>
                <p className="text-sm text-muted-foreground">
                  When available, we prioritize organizations rated by Charity Navigator, 
                  GiveWell, or Charity Watch. These independent evaluators assess financial 
                  health, accountability, and program effectiveness.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-mono text-primary">4</span>
              </div>
              <div>
                <h3 className="font-medium text-foreground">Proven Track Record</h3>
                <p className="text-sm text-muted-foreground">
                  Organizations must demonstrate measurable impact in their regions, 
                  with at least 3 years of operating history.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Understanding Ratings Section */}
        <section className="tactical-panel p-6 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Star className="h-5 w-5 text-primary" />
            Understanding Ratings
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We display ratings from trusted third-party evaluators when available:
          </p>
          
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 bg-secondary/30 rounded-lg">
              <h3 className="font-medium text-foreground mb-2">Charity Navigator</h3>
              <p className="text-sm text-muted-foreground">
                Uses a 0-100 scoring system examining financial health, accountability, 
                and transparency. A score of 90+ indicates exceptional performance.
              </p>
            </div>
            <div className="p-4 bg-secondary/30 rounded-lg">
              <h3 className="font-medium text-foreground mb-2">GiveWell</h3>
              <p className="text-sm text-muted-foreground">
                Focuses on cost-effectiveness and evidence of impact. Their "Top Charities" 
                represent the most impactful giving opportunities they've found.
              </p>
            </div>
            <div className="p-4 bg-secondary/30 rounded-lg">
              <h3 className="font-medium text-foreground mb-2">Charity Watch</h3>
              <p className="text-sm text-muted-foreground">
                Uses A-F letter grades based on financial efficiency, governance, and 
                transparency. An "A" rating means top-tier performance.
              </p>
            </div>
            <div className="p-4 bg-secondary/30 rounded-lg">
              <h3 className="font-medium text-foreground mb-2">Program Expense Ratio</h3>
              <p className="text-sm text-muted-foreground">
                Shows what percentage of funds go directly to programs vs. administration. 
                Higher is generally better, though context matters.
              </p>
            </div>
          </div>
        </section>

        {/* Data Sources Section */}
        <section className="tactical-panel p-6 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Database className="h-5 w-5 text-primary" />
            Data Sources
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Our country-level need assessments draw from authoritative global data sources:
          </p>
          
          <div className="space-y-3">
            {[
              { name: 'World Health Organization (WHO)', desc: 'Health infrastructure and disease burden data' },
              { name: 'UNICEF', desc: 'Child welfare, education access, and water/sanitation statistics' },
              { name: 'UNESCO', desc: 'Education enrollment and literacy rates' },
              { name: 'World Bank', desc: 'Economic indicators and poverty statistics' },
              { name: 'UN OCHA', desc: 'Humanitarian needs and emergency response data' },
              { name: 'JMP (WHO/UNICEF)', desc: 'Water and sanitation access monitoring' },
            ].map((source) => (
              <div key={source.name} className="flex items-center gap-3 text-sm">
                <ExternalLink className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">{source.name}</span>
                <span className="text-muted-foreground">— {source.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Transparency Section */}
        <section className="tactical-panel p-6 mb-8 border-l-4 border-accent">
          <h2 className="text-xl font-semibold text-foreground mb-4">A Note on Transparency</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We believe in being honest about our limitations:
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-accent">•</span>
              <span>Our data may not reflect the most recent developments in rapidly changing situations.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">•</span>
              <span>Not all effective organizations have third-party ratings—smaller local NGOs may be highly impactful but less visible.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">•</span>
              <span>Need levels are approximations based on available data; on-the-ground reality can vary significantly by region within a country.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">•</span>
              <span>We encourage donors to do additional research and consider direct engagement with organizations.</span>
            </li>
          </ul>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-muted-foreground">
          <p>Have questions or feedback? We'd love to hear from you.</p>
        </footer>
      </div>
    </div>
  );
}
