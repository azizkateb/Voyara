import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(5, "Please enter a valid phone number."),
  destination: z.string().min(1, "Please select a destination."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      destination: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Inquiry Sent Successfully",
      description: "Our concierge will contact you within 24 hours.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-24 bg-background relative z-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
              {t("contact.title")}
            </h2>
            <div className="h-0.5 w-24 bg-primary mb-8"></div>
            <p className="text-foreground/70 mb-12 max-w-md leading-relaxed">
              Ready to begin your journey? Contact our travel designers to start crafting your bespoke experience.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-white/10 bg-card flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-foreground/50 mb-1">Visit Us</h4>
                  <p className="text-lg font-serif text-foreground">125 Luxury Avenue, Suite 400<br/>New York, NY 10022</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-white/10 bg-card flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-foreground/50 mb-1">Call Us</h4>
                  <p className="text-lg font-serif text-foreground">+1 (800) 123-VARA</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-white/10 bg-card flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-foreground/50 mb-1">Email Us</h4>
                  <p className="text-lg font-serif text-foreground">concierge@voyara.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-white/5 p-8 rounded-2xl"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/70">{t("contact.name")}</FormLabel>
                        <FormControl>
                          <Input className="bg-background border-white/10 focus-visible:ring-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/70">{t("contact.email")}</FormLabel>
                        <FormControl>
                          <Input type="email" className="bg-background border-white/10 focus-visible:ring-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/70">{t("contact.phone")}</FormLabel>
                        <FormControl>
                          <Input type="tel" className="bg-background border-white/10 focus-visible:ring-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="destination"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/70">{t("contact.destination")}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background border-white/10 focus:ring-primary">
                              <SelectValue placeholder="Select destination" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="europe">Europe</SelectItem>
                            <SelectItem value="asia">Asia</SelectItem>
                            <SelectItem value="middle-east">Middle East</SelectItem>
                            <SelectItem value="americas">Americas</SelectItem>
                            <SelectItem value="other">Other / Undecided</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground/70">{t("contact.message")}</FormLabel>
                      <FormControl>
                        <Textarea 
                          className="bg-background border-white/10 focus-visible:ring-primary min-h-[120px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <button 
                  type="submit" 
                  className="w-full bg-primary text-background font-semibold py-4 rounded hover:bg-primary/90 transition-colors uppercase tracking-widest text-sm flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  {t("contact.submit")}
                </button>
              </form>
            </Form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
