import CardProfile from "@/components/CardProfile";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#A06DC2] to-[#8149A7] font-sans p-3 ">
      <CardProfile
        name="Rafael Almeida"
        image="/perfil.png"
        position="Desenvolvedor Full Stack"
        bio="Apaixonado por desenvolver soluções digitais de alto impacto. Especialista em stack JavaScript com React e Node.js."
      />
      <div className=""></div>
    </div>
  );
}
