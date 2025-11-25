import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Users, Package, Truck } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  const features = [
    {
      icon: <Package className="h-8 w-8 text-secondary" />,
      title: "Local Manufacturing",
      description: "Kenya's first local compounding and repackaging hub for pediatric HIV medications"
    },
    {
      icon: <Truck className="h-8 w-8 text-secondary" />,
      title: "Last-Mile Delivery",
      description: "Reliable logistics ensuring medications reach every child who needs them"
    },
    {
      icon: <Heart className="h-8 w-8 text-secondary" />,
      title: "Quality Assured",
      description: "GMP-compliant facilities with PPB licensing and MoH alignment"
    },
    {
      icon: <Users className="h-8 w-8 text-secondary" />,
      title: "Community Impact",
      description: "Serving 200,000+ children living with HIV across Kenya"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-primary-light text-primary-foreground py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Localizing Hope.
                <span className="block text-secondary">One Kit at a Time.</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl">
                We are transforming access to pediatric HIV treatment in Kenya by 
                localizing compounding, repackaging, and last-mile delivery.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-4">
                  <Link to="/get-involved">
                    Partner With Us
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8 py-4 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  <Link to="/impact">See Our Impact</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8 py-4 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={heroImage}
                alt="Caregiver with child holding MedLoc Pediatric Kit"
                className="rounded-lg shadow-strong max-w-full h-auto"
              />
              <div className="absolute -bottom-4 -right-4 bg-secondary text-secondary-foreground p-4 rounded-lg shadow-medium">
                <p className="font-bold text-lg">200,000+</p>
                <p className="text-sm">Children Served</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why MedLoc Africa?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our innovative approach addresses critical gaps in pediatric HIV treatment accessibility across Kenya
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-medium transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Ensure no child living with HIV in Kenya misses treatment due to 
                stock-outs or delays. We're building a sustainable ecosystem that 
                combines local manufacturing, digital tracking, and community partnerships.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-primary rounded-full"></div>
                  <span className="text-lg">30% reduction in stock-out rates</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-primary rounded-full"></div>
                  <span className="text-lg">25 counties targeted by 2027</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-primary rounded-full"></div>
                  <span className="text-lg">GMP-compliant local production</span>
                </div>
              </div>
            </div>
            <div className="bg-accent p-8 rounded-lg">
              <blockquote className="text-2xl italic text-accent-foreground mb-6">
                "Every child deserves uninterrupted access to life-saving HIV treatment."
              </blockquote>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">BO</span>
                </div>
                <div>
                  <p className="font-bold text-foreground">Braaten Ojiambo</p>
                  <p className="text-muted-foreground">Founder & Managing Director</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Us in Transforming Pediatric Healthcare
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Partner with MedLoc Africa to ensure every child in Kenya has access to 
            life-saving HIV medications. Together, we can eliminate treatment interruptions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-4">
              <Link to="/get-involved">
                Get Involved
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-4 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;