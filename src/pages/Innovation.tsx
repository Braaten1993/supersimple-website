import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Package, Smartphone, Truck, Shield, QrCode, MapPin } from "lucide-react";

const Innovation = () => {
  const processSteps = [
    {
      icon: <Package className="h-8 w-8 text-secondary" />,
      title: "Bulk Import",
      description: "Import quality raw materials and APIs from certified international suppliers"
    },
    {
      icon: <Shield className="h-8 w-8 text-secondary" />,
      title: "Local Compounding",
      description: "GMP-compliant manufacturing in our Nairobi facility with strict quality controls"
    },
    {
      icon: <Package className="h-8 w-8 text-secondary" />,
      title: "Packaging",
      description: "Custom pediatric kits with dosing tools and multilingual instructions"
    },
    {
      icon: <QrCode className="h-8 w-8 text-secondary" />,
      title: "Digital Tracking",
      description: "QR-code enabled tracking system for complete supply chain visibility"
    },
    {
      icon: <Truck className="h-8 w-8 text-secondary" />,
      title: "Dispatch",
      description: "Coordinated distribution to healthcare facilities across Kenya"
    },
    {
      icon: <MapPin className="h-8 w-8 text-secondary" />,
      title: "Last-Mile Delivery",
      description: "Direct delivery to ensure medications reach every child in need"
    }
  ];

  const digitalFeatures = [
    {
      title: "QR-Linked Instructions",
      description: "Scanning QR codes provides caregivers with video instructions in Swahili and English"
    },
    {
      title: "Real-Time Tracking",
      description: "Healthcare providers can track shipments and inventory levels in real-time"
    },
    {
      title: "Automated Alerts",
      description: "Proactive notifications for low stock levels and expiry date management"
    },
    {
      title: "Usage Analytics",
      description: "Data-driven insights to optimize distribution and predict demand patterns"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Innovation</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Revolutionizing pediatric HIV treatment through the LPV/r Pediatric Kit 
              and integrated digital logistics platform.
            </p>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                LPV/r Pediatric Kit
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Our flagship product combines high-quality lopinavir/ritonavir pellets with 
                precision dosing tools and comprehensive caregiver support materials.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Package className="h-4 w-4 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Pediatric-Optimized Pellets</h3>
                    <p className="text-muted-foreground">Carefully formulated LPV/r pellets designed specifically for children's dosing requirements</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Smartphone className="h-4 w-4 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Precision Dosing Tools</h3>
                    <p className="text-muted-foreground">Calibrated spoons and syringes ensuring accurate medication administration</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <QrCode className="h-4 w-4 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">QR-Linked Instructions</h3>
                    <p className="text-muted-foreground">Multilingual video instructions accessible via QR codes on each package</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-accent p-8 rounded-lg">
              <div className="text-center">
                <Badge variant="secondary" className="mb-4">GMP Certified</Badge>
                <h3 className="text-2xl font-bold text-accent-foreground mb-4">
                  Quality Standards
                </h3>
                <ul className="space-y-3 text-left">
                  <li className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <span>PPB Licensed Manufacturing</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <span>WHO GMP Compliance</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <span>MoH Aligned Protocols</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <span>International Quality Standards</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Flow */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Process
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From bulk import to last-mile delivery, every step is optimized for 
              quality, compliance, and accessibility.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <Card key={index} className="relative">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    {step.icon}
                    <Badge variant="outline">{index + 1}</Badge>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Platform */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Digital Integration
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our technology platform provides end-to-end visibility and support 
              for healthcare providers and caregivers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {digitalFeatures.map((feature, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-primary">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Experience Our Innovation
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            See how MedLoc Africa's innovative approach is transforming pediatric 
            HIV treatment accessibility across Kenya.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/impact">View Impact Data</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/contact">Request Demo</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Innovation;