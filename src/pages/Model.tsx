import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Building, Users, Heart, DollarSign, Handshake, Globe, ArrowRight } from "lucide-react";

const Model = () => {
  const stakeholders = [
    {
      icon: <Building className="h-8 w-8 text-secondary" />,
      title: "Government Partners",
      entities: ["Ministry of Health", "NASCOP", "County Governments"],
      role: "Policy support, regulatory approval, and public health integration"
    },
    {
      icon: <Heart className="h-8 w-8 text-secondary" />,
      title: "NGOs & Donors",
      entities: ["Global Fund", "USAID", "PEPFAR", "Local NGOs"],
      role: "Funding, technical assistance, and program implementation support"
    },
    {
      icon: <Users className="h-8 w-8 text-secondary" />,
      title: "Private Clinics",
      entities: ["Private Healthcare Providers", "Faith-based Organizations"],
      role: "Service delivery, patient care, and fee-for-service revenue"
    }
  ];

  const partnerships = [
    {
      name: "Ministry of Health (MoH)",
      type: "Government",
      description: "Strategic alignment with national HIV treatment protocols and policy frameworks"
    },
    {
      name: "NASCOP",
      type: "Government",
      description: "Collaboration on pediatric HIV treatment guidelines and supply chain optimization"
    },
    {
      name: "Cipla Pharmaceuticals",
      type: "Industry",
      description: "API supply partnership and technical manufacturing support"
    },
    {
      name: "Global Fund Implementers",
      type: "Donor",
      description: "Program funding and technical assistance for scale-up activities"
    }
  ];

  const revenueStreams = [
    {
      stream: "Government Procurement",
      description: "Direct contracts with MoH and county governments for public sector supply",
      percentage: 40
    },
    {
      stream: "NGO/Donor Programs",
      description: "Funded programs through international development organizations",
      percentage: 35
    },
    {
      stream: "Private Healthcare",
      description: "Fee-for-service delivery to private clinics and healthcare providers",
      percentage: 25
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Model</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              A sustainable, multi-stakeholder approach that ensures financial viability 
              while maximizing impact for pediatric HIV treatment in Kenya.
            </p>
          </div>
        </div>
      </section>

      {/* Sustainability Triangle */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Financial Sustainability Triangle
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our model balances social impact with financial sustainability through 
              diversified revenue streams and strategic partnerships.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {stakeholders.map((stakeholder, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {stakeholder.icon}
                  </div>
                  <CardTitle className="text-primary">{stakeholder.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    {stakeholder.entities.map((entity, entityIndex) => (
                      <Badge key={entityIndex} variant="outline">{entity}</Badge>
                    ))}
                  </div>
                  <p className="text-muted-foreground">{stakeholder.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Revenue Distribution */}
          <div className="bg-accent p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-center text-accent-foreground mb-8">
              Revenue Diversification Strategy
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {revenueStreams.map((stream, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{stream.percentage}%</div>
                  <h4 className="font-semibold text-accent-foreground mb-2">{stream.stream}</h4>
                  <p className="text-sm text-muted-foreground">{stream.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Partnerships */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Strategic Partnerships
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Building a robust ecosystem through collaboration with government, 
              industry, and development partners.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {partnerships.map((partnership, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-foreground">{partnership.name}</h3>
                    <Badge variant="secondary">{partnership.type}</Badge>
                  </div>
                  <p className="text-muted-foreground">{partnership.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Investor Appeal */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Investor Appeal
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                MedLoc Africa offers a unique investment opportunity that combines 
                significant social impact with sustainable financial returns.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <DollarSign className="h-4 w-4 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Revenue Diversification</h3>
                    <p className="text-muted-foreground">Multiple revenue streams reduce risk and ensure stable cash flow</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Globe className="h-4 w-4 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Scalable Model</h3>
                    <p className="text-muted-foreground">Proven approach ready for replication across Sub-Saharan Africa</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Handshake className="h-4 w-4 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Strong Partnerships</h3>
                    <p className="text-muted-foreground">Established relationships with key stakeholders and implementers</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-primary text-primary-foreground p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-6">Investment Highlights</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Market Size</span>
                  <span className="font-bold">$50M+ annually</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Target Counties</span>
                  <span className="font-bold">25 by 2027</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Revenue Growth</span>
                  <span className="font-bold">150% projected</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Social Impact</span>
                  <span className="font-bold">200K+ children</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Partner with MedLoc Africa to create sustainable impact in pediatric 
            healthcare while achieving meaningful returns on investment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" asChild className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
              <Link to="/get-involved">
                Become a Partner
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
              <Link to="/contact">Request Investor Deck</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Model;