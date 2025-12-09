import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface EmailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Email, куда будут приходить заявки
const RECIPIENT_EMAIL = "prossfx@gmail.com";

const EmailDialog = ({ open, onOpenChange }: EmailDialogProps) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("_subject", "Новая заявка на получение советника PROSSFX");
      formData.append("_template", "table");
      
      const response = await fetch(`https://formsubmit.co/${RECIPIENT_EMAIL}`, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        toast.success("Спасибо! Мы отправим вам советника на указанный email.");
        setEmail("");
        setName("");
        onOpenChange(false);
      } else {
        toast.error("Произошла ошибка. Попробуйте еще раз.");
      }
    } catch (error) {
      toast.error("Произошла ошибка. Попробуйте еще раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md backdrop-blur-xl bg-[hsl(var(--card))]/95 border-[hsl(var(--glass-border))]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-[hsl(var(--glow-cyan))] to-[hsl(var(--glow-teal))] bg-clip-text text-transparent">
            Получить советника PROSSFX
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Введите ваши данные и мы отправим советника на указанный email
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Имя</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Введите ваше имя"
              required
              className="bg-[hsl(var(--muted))]/50 border-[hsl(var(--glass-border))] focus:border-[hsl(var(--glow-cyan))]"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="bg-[hsl(var(--muted))]/50 border-[hsl(var(--glass-border))] focus:border-[hsl(var(--glow-cyan))]"
            />
          </div>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-[hsl(var(--glow-cyan))] to-[hsl(var(--glow-teal))] hover:opacity-90 text-white py-6 rounded-xl shadow-[var(--shadow-glow)] transition-all duration-300 disabled:opacity-50"
          >
            {isSubmitting ? "Отправка..." : "Получить советника бесплатно"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EmailDialog;
