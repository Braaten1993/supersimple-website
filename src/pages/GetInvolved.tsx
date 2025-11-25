import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Handshake, DollarSign, Users, FileText, Download, ArrowRight, Mail } from "lucide-react";

const GetInvolved = () => {
  const ways = [
    {
      icon: <Heart className="h-8 w-8 text-secondary" />,
      title: "Donate / Support",
      description: "Direct financial support to expand our reach and impact across Kenya",
      actions: ["One-time donation", "Monthly giving program", "Sponsor specific counties"],
      cta: "Donate Now"
    },
    {
      icon: <Handshake className="h-8 w-8 text-secondary" />,
      title: "Partner With Us",
      description: "Strategic partnerships to strengthen our supply chain and delivery network",
      actions: ["Distribution partnerships", "Technical collaboration", "Advocacy support"],
      cta: "Explore Partnership"
    },
    {
      icon: <DollarSign className="h-8 w-8 text-secondary" />,
      title: "Invest",
      description: "Join impact investors supporting sustainable healthcare solutions in Africa",
      actions: ["Equity investment", "Social impact bonds", "Blended finance opportunities"],
      cta: "Investment Opportunities"
    }
  ];

  const partnerTypes = [
    {
      type: "Healthcare Organizations",
      description: "Hospitals, clinics, and healthcare networks looking to improve pediatric HIV treatment outcomes",
      benefits: ["Reliable supply chain", "Quality assurance", "Technical support"]
    },
    {
      type: "NGOs & Development Partners",
      description: "International and local organizations working on HIV/AIDS programs in Kenya",
      benefits: ["Program alignment", "Impact measurement", "Cost effectiveness"]
    },
    {
      type: "Government Agencies",
      description: "National and county government partners supporting public health initiatives",
      benefits: ["Policy alignment", "Regulatory compliance", "Public-private collaboration"]
    },
    {
      type: "Corporate Partners",
      description: "Companies committed to social impact and corporate social responsibility",
      benefits: ["Brand alignment", "Employee engagement", "Measurable impact"]
    }
  ];

  const investmentTiers = [
    {
      level: "Strategic Investor",
      amount: "$500K+",
      benefits: ["Board representation", "Strategic input", "Expansion priority", "Full reporting access"]
    },
    {
      level: "Impact Investor",
      amount: "$100K - $500K",
      benefits: ["Quarterly reports", "Site visits", "Impact metrics", "Network access"]
    },
    {
      level: "Supporting Investor",
      amount: "$25K - $100K",
      benefits: ["Annual reports", "Impact updates", "Recognition", "Community access"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Get Involved</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Join us in ensuring every child in Kenya has access to life-saving HIV medicines. 
              Together, we can eliminate treatment interruptions.
            </p>
          </div>
        </div>
      </section>

      {/* Ways to Get Involved */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How You Can Help
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Multiple ways to support our mission and create lasting impact 
              in pediatric healthcare across Kenya.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {ways.map((way, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {way.icon}
                  </div>
                  <CardTitle className="text-primary">{way.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">{way.description}</p>
                  <div className="space-y-2 mb-6">
                    {way.actions.map((action, actionIndex) => (
                      <div key={actionIndex} className="flex items-center justify-center space-x-2">
                        <div className="w-2 h-2 bg-secondary rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{action}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full" asChild>
                    <Link to="/contact">
                      {way.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Opportunities */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Partnership Opportunities
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We work with diverse partners to build a comprehensive ecosystem 
              supporting pediatric HIV treatment in Kenya.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {partnerTypes.map((partner, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3">{partner.type}</h3>
                  <p className="text-muted-foreground mb-4">{partner.description}</p>
                  <div className="space-y-2">
                    <p className="font-semibold text-foreground">Partnership Benefits:</p>
                    {partner.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Tiers */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Investment Opportunities
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Impact investment tiers designed to match your commitment level 
              and engagement preferences.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {investmentTiers.map((tier, index) => (
              <Card key={index} className={index === 1 ? "border-primary shadow-medium" : ""}>
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-foreground mb-2">{tier.level}</h3>
                    <p className="text-3xl font-bold text-primary mb-4">{tier.amount}</p>
                  </div>
                  <div className="space-y-3">
                    {tier.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-secondary rounded-full"></div>
                        <span className="text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">
                <Download className="mr-2 h-5 w-5" />
                Download Investment Deck
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Current Partners
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Proudly working alongside organizations committed to transforming 
              pediatric healthcare in Kenya.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary-foreground/10 rounded-lg p-6 mb-4">
                <Users className="h-12 w-12 text-secondary mx-auto" />
              </div>
              <h3 className="font-bold mb-2">Ministry of Health</h3>
              <p className="text-sm opacity-75">Policy alignment and regulatory support</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-foreground/10 rounded-lg p-6 mb-4">
                <Handshake className="h-12 w-12 text-secondary mx-auto" />
              </div>
              <h3 className="font-bold mb-2">NASCOP</h3>
              <p className="text-sm opacity-75">HIV program coordination</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-foreground/10 rounded-lg p-6 mb-4">
                <FileText className="h-12 w-12 text-secondary mx-auto" />
              </div>
              <h3 className="font-bold mb-2">Cipla</h3>
              <p className="text-sm opacity-75">API supply partnership</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-foreground/10 rounded-lg p-6 mb-4">
                <Heart className="h-12 w-12 text-secondary mx-auto" />
              </div>
              <h3 className="font-bold mb-2">Global Fund</h3>
              <p className="text-sm opacity-75">Implementation support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make an Impact?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Let's discuss how your support can help ensure no child in Kenya 
            misses their HIV treatment. Contact us today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" asChild className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
              <Link to="/contact">
                <Mail className="mr-2 h-5 w-5" />
                Contact Our Team
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
              <Link to="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;