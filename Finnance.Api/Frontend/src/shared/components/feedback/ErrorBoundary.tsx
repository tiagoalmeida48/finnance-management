import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button, IconTile } from '@/shared/components/ui';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Erro de renderização capturado pelo ErrorBoundary:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 p-6 text-center">
        <IconTile icon={AlertTriangle} tone="expense" />
        <div className="max-w-md space-y-1">
          <h1 className="text-h2 text-text">Algo deu errado</h1>
          <p className="text-text-muted">
            Não foi possível exibir esta tela. Tente novamente ou recarregue a página.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button type="button" onClick={this.handleReset}>
            <RotateCcw size={16} aria-hidden />
            Tentar novamente
          </Button>
          <Button type="button" variant="outline" onClick={this.handleReload}>
            Recarregar página
          </Button>
        </div>
      </div>
    );
  }
}
