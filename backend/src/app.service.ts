import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: "online",
      servico: "Sistema Hospitalar - API",
      versoes: {
        pacientes: "/pacientes",
        doencas: "/doencas",
        remedios: "/remedios",
        prescricoes: "/prescricoes",
      },
    };
  }
}
