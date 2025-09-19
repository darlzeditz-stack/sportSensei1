import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface UsernameEntryProps {
  open: boolean;
  onUsernameSet: (username: string) => void;
}

export function UsernameEntry({ open, onUsernameSet }: UsernameEntryProps) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      localStorage.setItem("sportsensei-username", username.trim());
      onUsernameSet(username.trim());
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md" data-testid="modal-username-entry">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            Welcome to SportSensei V2
          </DialogTitle>
          <DialogDescription className="text-center">
            Your AI-powered sports coaching companion for athletes of all abilities.
            Enter your name to get started on your athletic journey.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-base font-medium">
              Your Name
            </Label>
            <Input
              id="username"
              type="text"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="text-lg h-12"
              autoFocus
              data-testid="input-username"
              required
            />
          </div>
          
          <DialogFooter>
            <Button
              type="submit"
              className="w-full h-12 text-lg font-semibold"
              disabled={!username.trim()}
              data-testid="button-continue"
            >
              Start Your Athletic Journey
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}