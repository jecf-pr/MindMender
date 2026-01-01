import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Palette, Shirt, Sparkles, Star, 
  Crown, Sun, Gem, Cloud, 
  Glasses, Snowflake
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import bmoImage from "@assets/bmorosto_1762035613823.jpg";

export default function CustomPage() {
  const { toast } = useToast();
  const [outfit, setOutfit] = useState("Padrão");

  const outfits = [
    { 
      name: "Padrão", 
      icon: Shirt, 
      desc: "O visual clássico e acolhedor do BMO.",
      ornament: null,
      color: "text-primary"
    },
    { 
      name: "Inverno", 
      icon: Cloud, 
      desc: "Cachecol quentinho e gorro de lã.",
      ornament: (
        <>
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-500 w-32 h-12 rounded-t-full border-b-4 border-blue-600 shadow-lg flex items-center justify-center">
            <div className="w-6 h-6 bg-white rounded-full absolute -top-3 shadow-sm" />
          </div>
          <div className="absolute top-4 right-4 animate-bounce delay-75">
            <Snowflake className="h-6 w-6 text-blue-200" />
          </div>
          <div className="absolute top-12 left-2 animate-bounce">
            <Snowflake className="h-4 w-4 text-blue-100" />
          </div>
        </>
      ),
      color: "text-blue-500"
    },
    { 
      name: "Verão", 
      icon: Sun, 
      desc: "Óculos de sol e muita alegria.",
      ornament: (
        <>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-4 z-10">
            <div className="w-16 h-8 bg-black/80 rounded-full border-2 border-white/20 backdrop-blur-sm" />
            <div className="w-16 h-8 bg-black/80 rounded-full border-2 border-white/20 backdrop-blur-sm" />
          </div>
          <div className="absolute -top-12 -right-8 animate-spin-slow">
            <Sun className="h-16 w-16 text-yellow-400 fill-yellow-400 opacity-50" />
          </div>
        </>
      ),
      color: "text-orange-500"
    },
    { 
      name: "Elegante", 
      icon: Crown, 
      desc: "Gravata borboleta e muita classe.",
      ornament: (
        <>
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 drop-shadow-xl">
            <Crown className="h-16 w-16 text-yellow-500 fill-yellow-500 animate-pulse" />
          </div>
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
            <div className="relative">
              <div className="w-8 h-8 bg-primary rotate-45 rounded-sm" />
              <div className="w-8 h-8 bg-primary rotate-45 rounded-sm absolute top-0 -left-4" />
              <div className="w-8 h-8 bg-primary rotate-45 rounded-sm absolute top-0 -right-4" />
              <div className="w-4 h-4 bg-primary-foreground/20 rounded-full absolute top-2 left-2 shadow-inner" />
            </div>
          </div>
        </>
      ),
      color: "text-purple-500"
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 h-full overflow-y-auto pb-24 pt-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Palette className="h-8 w-8 text-primary" />
          Estilo do MIB
        </h1>
        <p className="text-muted-foreground italic">"BMO gosta de se vestir bem para te ajudar melhor!"</p>
      </div>

      <div className="flex justify-center py-12">
        <div className="relative">
          <Avatar className="h-48 w-48 border-8 border-primary shadow-2xl ring-4 ring-primary/20">
            <AvatarImage src={bmoImage} />
            <AvatarFallback className="text-4xl">MIB</AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-primary px-6 py-2 rounded-full text-primary-foreground font-black shadow-lg">
            {outfit.toUpperCase()}
          </div>
          {outfits.find(o => o.name === outfit)?.ornament}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {outfits.map((o) => (
          <Card 
            key={o.name}
            onClick={() => {
              setOutfit(o.name);
              toast({ 
                title: `MIB: ${o.name}`, 
                description: "Novo estilo aplicado com sucesso!",
              });
            }}
            className={`p-6 cursor-pointer transition-all border-2 flex gap-4 items-center group ${
              outfit === o.name 
                ? "bg-primary/10 border-primary shadow-md scale-[1.02]" 
                : "bg-background border-transparent hover:border-primary/20 hover:bg-accent/50"
            }`}
          >
            <div className={`p-4 rounded-2xl bg-background shadow-inner transition-transform group-hover:rotate-12 ${o.color}`}>
              <o.icon className="h-8 w-8" />
            </div>
            <div className="flex-1 space-y-1">
              <h3 className="text-xl font-black">{o.name}</h3>
              <p className="text-sm text-muted-foreground">{o.desc}</p>
            </div>
            {outfit === o.name && (
              <div className="bg-primary rounded-full p-1">
                <Crown className="h-4 w-4 text-primary-foreground" />
              </div>
            )}
          </Card>
        ))}
      </div>

      <Card className="p-8 bg-primary/5 border-dashed border-2 border-primary/20 text-center">
        <p className="text-primary font-bold">Mais estilos em breve... BMO está costurando!</p>
      </Card>
    </div>
  );
}
