import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Users, MapPin, Package, Clock, Heart, Target } from "lucide-react";

const Impact = () => {
  const stats = [
    {
      icon: <Users className="h-8 w-8 text-secondary" />,
      number: "200,000+",
      label: "Children with HIV in Kenya",
      description: "Total population we're committed to serving"
    },
    {
      icon: <Package className="h-8 w-8 text-secondary" />,
      number: "30%",
      label: "Stock-out rate reduction",
      description: "Achieved through local production"
    },
    {
      icon: <MapPin className="h-8 w-8 text-secondary" />,
      number: "25",
      label: "Counties targeted by 2027",
      description: "Expanding across Kenya systematically"
    },
    {
      icon: <Clock className="h-8 w-8 text-secondary" />,
      number: "48hrs",
      label: "Average delivery time",
      description: "From dispatch to healthcare facility"
    }
  ];

  const sdgAlignment = [
    {
      goal: "SDG 3: Good Health & Well-Being",
      description: "Ensuring healthy lives and promoting well-being for all at all ages",
      progress: 85
    },
    {
      goal: "SDG 10: Reduced Inequalities",
      description: "Reducing inequalities in healthcare access across Kenya",
      progress: 70
    },
    {
      goal: "SDG 17: Partnerships for Goals",
      description: "Strengthening partnerships with government, NGOs, and private sector",
      progress: 90
    }
  ];

  const stories = [
    {
      name: "Grace Mwangi",
      role: "Caregiver, Nairobi",
      story: "Since MedLoc started delivering to our clinic, my son hasn't missed a single dose. The Swahili instructions make everything so much clearer.",
      impact: "Improved adherence"
    },
    {
      name: "Dr. James Ochieng",
      role: "Pediatrician, Kisumu",
      story: "Stock-outs used to be our biggest challenge. Now we can focus on patient care instead of worrying about supply disruptions.",
      impact: "Better patient outcomes"
    },
    {
      name: "Mary Akinyi",
      role: "Community Health Worker",
      story: "The QR codes have transformed how we educate caregivers. They can watch the instructions at home and feel confident giving medications.",
      impact: "Enhanced education"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Impact</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Measuring success through improved access, reduced stock-outs, 
              and better health outcomes for children across Kenya.
            </p>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Impact by Numbers
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real data showing how MedLoc Africa is transforming pediatric HIV treatment access
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    {stat.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-primary mb-2">{stat.number}</h3>
                  <h4 className="text-lg font-semibold text-foreground mb-2">{stat.label}</h4>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SDG Alignment */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              UN SDG Alignment
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our work directly contributes to achieving the United Nations Sustainable Development Goals
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {sdgAlignment.map((sdg, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">UN SDG</Badge>
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-primary">{sdg.goal}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{sdg.description}</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{sdg.progress}%</span>
                    </div>
                    <Progress value={sdg.progress} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Stories of Impact
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real voices from caregivers, healthcare providers, and community workers 
              whose lives have been transformed by our work
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {stories.map((story, index) => (
              <Card key={index} className="relative">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <Heart className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground">{story.name}</h3>
                      <p className="text-sm text-muted-foreground">{story.role}</p>
                    </div>
                  </div>
                  <blockquote className="text-muted-foreground italic mb-4">
                    "{story.story}"
                  </blockquote>
                  <Badge variant="outline" className="text-primary border-primary">
                    {story.impact}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Looking Ahead: 2027 Goals
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Our ambitious targets for expanding impact across Kenya
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">25</div>
              <div className="text-lg mb-2">Counties Covered</div>
              <div className="text-sm opacity-75">Full geographic coverage</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">50%</div>
              <div className="text-lg mb-2">Stock-out Reduction</div>
              <div className="text-sm opacity-75">Further improvement target</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">100,000</div>
              <div className="text-lg mb-2">Children Directly Served</div>
              <div className="text-sm opacity-75">Annual treatment provision</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;