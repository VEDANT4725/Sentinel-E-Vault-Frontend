import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Shield, Send, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { submitInquiry } from '../Api';

const TalkToUsModal = ({ open, onOpenChange }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    inquiryType: '',
    message: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitInquiry(formData);
      setIsSubmitting(false);
      setIsSubmitted(true);
      toast.success('Message sent successfully!');
    } catch (error) {
      setIsSubmitting(false);
      toast.error(error.message || 'Failed to send message.');
    }

    // Reset form after a delay or when closed
    setTimeout(() => {
      if (!open) {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', company: '', inquiryType: '', message: '' });
      }
    }, 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value) => {
    setFormData((prev) => ({ ...prev, inquiryType: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-zinc-950 border-zinc-800 text-white overflow-hidden">
        {isSubmitted ? (
          <div className="py-12 flex flex-col items-center text-center animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
            <p className="text-zinc-400 max-w-[300px] mb-8">
              Thank you for reaching out. Our team will get back to you within 24 hours.
            </p>
            <Button
              onClick={() => onOpenChange(false)}
              className="bg-primary text-black hover:bg-primary/90"
            >
              Close Window
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader className="space-y-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">Contact Sales & Support</span>
              </div>
              <DialogTitle className="text-2xl font-bold">Talk to our security experts</DialogTitle>
              <DialogDescription className="text-zinc-400">
                Have questions about enterprise features, pricing, or technical implementations? We're here to help.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-zinc-300">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="FullName"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-zinc-900 border-zinc-800 focus:border-primary/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-zinc-300">Work Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="mail@company.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-zinc-900 border-zinc-800 focus:border-primary/50 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="company" className="text-zinc-300">Company (Optional)</Label>
                <Input
                  id="company"
                  name="company"
                  placeholder="Acme Inc."
                  value={formData.company}
                  onChange={handleChange}
                  className="bg-zinc-900 border-zinc-800 focus:border-primary/50 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="inquiryType" className="text-zinc-300">Inquiry Type</Label>
                <Select onValueChange={handleSelectChange} required>
                  <SelectTrigger className="bg-zinc-900 border-zinc-800 focus:border-primary/50 text-zinc-300">
                    <SelectValue placeholder="Select a topic" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800 text-zinc-300">
                    <SelectItem value="sales">Enterprise Sales</SelectItem>
                    <SelectItem value="support">Technical Support</SelectItem>
                    <SelectItem value="partnership">Partnership</SelectItem>
                    <SelectItem value="security">Security Vulnerability</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-zinc-300">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="How can we help you?"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="min-h-[100px] bg-zinc-900 border-zinc-800 focus:border-primary/50 transition-colors"
                />
              </div>

              <DialogFooter className="pt-4">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => onOpenChange(false)}
                  className="text-zinc-400 hover:text-white hover:bg-zinc-900"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-primary text-black hover:bg-primary/90 gap-2 min-w-[140px]"
                >
                  {isSubmitting ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </DialogFooter>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default TalkToUsModal;
