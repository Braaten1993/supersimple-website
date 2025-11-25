import { Card, CardContent } from "@/components/ui/card";
import { Heart, Target, Eye, Shield } from "lucide-react";
import medlocLab from "@/assets/medloc-lab.jpg";

const About = () => {
  const values = [
    {
      icon: <Heart className="h-8 w-8 text-secondary" />,
      title: "Innovation",
      description: "Pioneering solutions for pediatric HIV treatment accessibility in Kenya through local manufacturing and technology."
    },
    {
      icon: <Shield className="h-8 w-8 text-secondary" />,
      title: "Integrity",
      description: "Maintaining the highest standards of quality, compliance, and ethical practices in all our operations."
    },
    {
      icon: <Target className="h-8 w-8 text-secondary" />,
      title: "Community",
      description: "Building strong partnerships with healthcare providers, caregivers, and communities across Kenya."
    },
    {
      icon: <Eye className="h-8 w-8 text-secondary" />,
      title: "Resilience", 
      description: "Committed to overcoming challenges and ensuring sustainable access to life-saving medicines."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About MedLoc Africa</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Transforming pediatric HIV treatment accessibility across Kenya through innovation, 
              local manufacturing, and community partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  Founded by <strong className="text-primary">Braaten Ojiambo, BSc, BMed</strong>, 
                  MedLoc Africa emerged from a critical need to address the challenges facing 
                  pediatric HIV treatment in Kenya.
                </p>
                <p>
                  As Kenya's first local compounding and repackaging hub for pediatric HIV treatment, 
                  we recognized that over 200,000 children living with HIV in Kenya were facing 
                  treatment interruptions due to stock-outs and supply chain delays.
                </p>
                <p>
                  Our innovative approach combines local pharmaceutical manufacturing with 
                  cutting-edge logistics and digital tracking systems to ensure no child 
                  misses their life-saving treatment.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <img 
                src={medlocLab} 
                alt="MedLoc Africa modern compounding laboratory showing professional medical equipment, organized workstations, and sterile packaging environment"
                className="w-full h-64 md:h-80 object-cover rounded-lg shadow-lg"
              />
              <div className="bg-accent p-6 rounded-lg">
                <blockquote className="text-lg italic text-accent-foreground">
                  "Every child deserves uninterrupted access to life-saving HIV treatment. 
                  MedLoc Africa exists to make this a reality across Kenya."
                </blockquote>
                <cite className="block mt-3 text-primary font-semibold text-sm">
                  - Braaten Ojiambo, Founder & Managing Director
                </cite>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Purpose
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Driving sustainable change in pediatric healthcare across Kenya
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-4">Mission</h3>
                <p className="text-lg text-muted-foreground">
                  Ensure no child living with HIV in Kenya misses treatment due to 
                  stock-outs or delays by providing locally manufactured, quality-assured 
                  pediatric HIV medications with reliable last-mile delivery.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-4">Vision</h3>
                <p className="text-lg text-muted-foreground">
                  A future where African children have uninterrupted access to 
                  life-saving medicines, supported by resilient local healthcare 
                  systems and innovative delivery solutions.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Values */}
          <div>
            <h3 className="text-3xl font-bold text-center text-foreground mb-12">Our Values</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="flex justify-center mb-4">
                      {value.icon}
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-3">{value.title}</h4>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;