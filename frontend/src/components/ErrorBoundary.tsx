import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: "" };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message || "Erro inesperado" };
  }

  reset = () => {
    this.setState({ hasError: false, message: "" });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="card" style={{ maxWidth: 640, margin: "40px auto" }}>
          <h2>Ops! Algo deu errado nesta página</h2>
          <p className="text-muted" style={{ marginBottom: 16 }}>
            O menu lateral continua funcionando. Você pode voltar para onde estava ou ir ao Dashboard sem precisar recarregar o navegador.
          </p>
          <p style={{ fontSize: 13, color: "#991b1b", marginBottom: 20 }}>
            Detalhe técnico: {this.state.message}
          </p>
          <div className="card-actions">
            <button
              className="btn btn-primary"
              onClick={() => {
                this.reset();
                window.history.back();
              }}
            >
              ← Voltar para onde estava
            </button>
            <button
              className="btn btn-outline"
              onClick={() => {
                this.reset();
                window.location.href = "/";
              }}
            >
              Ir para o Dashboard
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
