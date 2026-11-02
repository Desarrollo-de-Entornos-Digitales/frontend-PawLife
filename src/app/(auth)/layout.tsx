import { Card, CardBody } from '@/components/ui';

/** Layout de las pantallas públicas (login y registro): tarjeta centrada. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
    <main className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">PawLife</h1>
            <p className="mt-1 text-sm text-gray-500">La información de tus mascotas en un solo lugar.</p>
        </div>
        <Card>
            <CardBody>{children}</CardBody>
        </Card>
        </div>
    </main>
    );
}
