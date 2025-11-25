import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, MessageSquare, Send } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6 text-secondary" />,
      title: "Address",
      details: ["MedLoc Africa Hub", "Nairobi, Kenya", "Industrial Area"]
    },
    {
      icon: <Phone className="h-6 w-6 text-secondary" />,
      title: "Phone",
      details: ["+254 (0) 700 MEDLOC", "+254 (0) 700 633 562"]
    },
    {
      icon: <Mail className="h-6 w-6 text-secondary" />,
      title: "Email",
      details: ["info@medlocafrica.co.ke", "partnerships@medlocafrica.co.ke"]
    },
    {
      icon: <Clock className="h-6 w-6 text-secondary" />,
      title: "Business Hours",
      details: ["Monday - Friday: 8:00 AM - 6:00 PM", "Saturday: 9:00 AM - 2:00 PM", "Sunday: Closed"]
    }
  ];

  const quickActions = [
    {
      title: "Partnership Inquiry",
      description: "Explore collaboration opportunities",
      action: "partnership"
    },
    {
      title: "Investment Information",
      description: "Learn about investment opportunities",
      action: "investment"
    },
    {
      title: "Media & Press",
      description: "Media inquiries and press requests",
      action: "media"
    },
    {
      title: "General Inquiry",
      description: "General questions and information",
      action: "general"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Ready to partner with us? Have questions about our work? 
              We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How Can We Help?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the option that best describes your inquiry for faster assistance.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {quickActions.map((action, index) => (
              <Card key={index} className="hover:shadow-medium transition-shadow duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-bold text-foreground mb-2">{action.title}</h3>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="Enter your first name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Enter your last name" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="Enter your email address" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="organization">Organization</Label>
                  <Input id="organization" placeholder="Your organization (optional)" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="What is this regarding?" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us more about your inquiry..."
                    className="min-h-[120px]"
                  />
                </div>
                
                <Button className="w-full" size="lg">
                  <Send className="mr-2 h-5 w-5" />
                  Send Message
                </Button>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Get in Touch</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  We're here to answer your questions and explore how we can work 
                  together to improve pediatric HIV treatment in Kenya.
                </p>
              </div>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          {info.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-foreground mb-2">{info.title}</h3>
                          {info.details.map((detail, detailIndex) => (
                            <p key={detailIndex} className="text-muted-foreground">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {/* WhatsApp */}
              <Card className="bg-secondary text-secondary-foreground">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <MessageSquare className="h-6 w-6" />
                    <div>
                      <h3 className="font-bold mb-1">WhatsApp Hotline</h3>
                      <p className="opacity-90">+254 700 MEDLOC</p>
                      <p className="text-sm opacity-75">For urgent inquiries and real-time support</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media and Additional Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Follow Our Journey</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Stay updated on our impact, partnerships, and innovations in pediatric healthcare.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground font-bold">in</span>
                </div>
                <h3 className="font-bold text-foreground mb-2">LinkedIn</h3>
                <p className="text-sm text-muted-foreground mb-4">Professional updates and partnerships</p>
                <Button variant="outline" size="sm">Follow Us</Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground font-bold">X</span>
                </div>
                <h3 className="font-bold text-foreground mb-2">Twitter/X</h3>
                <p className="text-sm text-muted-foreground mb-4">Real-time updates and news</p>
                <Button variant="outline" size="sm">Follow Us</Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground font-bold">IG</span>
                </div>
                <h3 className="font-bold text-foreground mb-2">Instagram</h3>
                <p className="text-sm text-muted-foreground mb-4">Behind-the-scenes and impact stories</p>
                <Button variant="outline" size="sm">Follow Us</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Let's Transform Healthcare Together
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Whether you're interested in partnership, investment, or learning more 
            about our work, we're excited to connect with you.
          </p>
          <Button size="lg" variant="secondary">
            <Mail className="mr-2 h-5 w-5" />
            Start the Conversation
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Contact;