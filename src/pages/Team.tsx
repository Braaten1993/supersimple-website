import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Linkedin, Mail, Users, Award, Heart } from "lucide-react";

const Team = () => {
  const founder = {
    name: "Braaten Ojiambo",
    title: "Founder & Managing Director",
    credentials: "BSc, BMed",
    bio: "A visionary leader with deep expertise in pharmaceutical sciences and public health. Braaten recognized the critical gap in pediatric HIV treatment access and founded MedLoc Africa to address this challenge through innovative local manufacturing and distribution solutions.",
    achievements: [
      "Led establishment of Kenya's first pediatric HIV compounding hub",
      "Secured regulatory approvals from PPB and MoH alignment",
      "Built strategic partnerships with government and development organizations",
      "Pioneer in pediatric HIV treatment localization in East Africa"
    ]
  };

  const teamMembers = [
    {
      name: "Dr. Sarah Mwangi",
      title: "Chief Pharmacist",
      department: "Quality Assurance",
      bio: "Pharmaceutical scientist with 15+ years in GMP manufacturing and pediatric formulations.",
      expertise: ["GMP Compliance", "Pediatric Formulations", "Quality Control"]
    },
    {
      name: "Cyril Simiyu",
      title: "Head of Operations",
      department: "Manufacturing",
      bio: "Operations expert specializing in pharmaceutical manufacturing and supply chain optimization.",
      expertise: ["Manufacturing Operations", "Supply Chain", "Process Optimization"]
    },
    {
      name: "Grace Nyong'o",
      title: "Logistics Manager",
      department: "Distribution",
      bio: "Logistics professional with expertise in cold chain management and last-mile delivery in Kenya.",
      expertise: ["Cold Chain", "Last-Mile Delivery", "Inventory Management"]
    },
    {
      name: "Victor Wanjala",
      title: "Quality Control Manager",
      department: "Quality Assurance",
      bio: "Analytical chemist ensuring every MedLoc product meets international quality standards.",
      expertise: ["Analytical Chemistry", "Method Validation", "Stability Testing"]
    },
    {
      name: "Mary Wanjiku",
      title: "Community Liaison",
      department: "Outreach",
      bio: "Community health expert bridging healthcare providers and caregivers across Kenya.",
      expertise: ["Community Health", "Training Programs", "Stakeholder Engagement"]
    },
    {
      name: "Michael Otieno",
      title: "Digital Systems Manager",
      department: "Technology",
      bio: "Technology specialist developing digital solutions for tracking and caregiver support.",
      expertise: ["Digital Health", "Tracking Systems", "Mobile Applications"]
    }
  ];

  const values = [
    {
      icon: <Heart className="h-6 w-6 text-secondary" />,
      title: "Passionate Innovation",
      description: "Young African innovators driving change in pediatric healthcare"
    },
    {
      icon: <Users className="h-6 w-6 text-secondary" />,
      title: "Collaborative Spirit",
      description: "Working together to ensure no child misses their treatment"
    },
    {
      icon: <Award className="h-6 w-6 text-secondary" />,
      title: "Excellence Commitment",
      description: "Maintaining the highest standards in everything we do"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Team</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Meet the passionate African innovators transforming pediatric HIV 
              treatment accessibility across Kenya.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">Founder</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                {founder.name}
              </h2>
              <p className="text-xl text-primary mb-2">{founder.title}</p>
              <p className="text-lg text-muted-foreground mb-6">{founder.credentials}</p>
              <p className="text-lg text-muted-foreground mb-8">{founder.bio}</p>
              
              <div className="flex gap-4">
                <Button variant="outline" size="sm">
                  <Linkedin className="h-4 w-4 mr-2" />
                  LinkedIn
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/contact">
                    <Mail className="h-4 w-4 mr-2" />
                    Contact
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="bg-accent p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-accent-foreground mb-6">
                Key Achievements
              </h3>
              <div className="space-y-4">
                {founder.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experienced professionals bringing together pharmaceutical science, 
              operations excellence, and community health expertise.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-primary-foreground font-bold text-lg">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
                    <p className="text-primary font-semibold">{member.title}</p>
                    <Badge variant="outline" className="mt-2">{member.department}</Badge>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
                  
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-foreground">Expertise:</p>
                    <div className="flex flex-wrap gap-1">
                      {member.expertise.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Drives Us
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our team is united by shared values and a common mission to ensure 
              every child has access to life-saving HIV treatment.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Are you passionate about transforming healthcare in Africa? 
            We're always looking for talented individuals to join our growing team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">View Open Positions</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/contact">Send Your CV</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;