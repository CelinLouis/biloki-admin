import AppLayout from "@/layouts/app-layout";
import {Head, Link, useForm} from "@inertiajs/react";
import {BreadcrumbItem} from "@/types";
import {FormEventHandler} from "react";
import {Badge} from "@/components/ui/badge";
import {Label} from "@/components/ui/label";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {Eye, Pencil, Trash2} from "lucide-react";

interface StockMovement {
    id: number;
    type: 'in' | 'out';
    quantity: number;
    reason: string | null;
    created_at: string;
    user: {name: string};
};

interface Props {
    product: {
        id: number;
        name: string;
        sku: string;
        price: string;
        description: string;
        quantity: number;
        status: 'active' | 'inactive';
        stock_movements: StockMovement[];
    }
}

const breadcrumbs: BreadcrumbItem[] = [
    {title: 'Produits', href: '/products'},
    {title: 'Detail', href: '#'},
]

export default function ProductShow({product}:Props){
    const {data, setData, post, processing, errors, reset } = useForm({
        type: 'in' as 'in' | 'out',
        quantity: 1,
        reason: ''
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(`/products/${product.id}/stock-movements`, {
            onSuccess: () => reset('quantity', 'reason')
        })
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={product.name}/>

            <div className="flex flex-col gap-6 p-4">
                <div className="flex items-start gap-4">
                    <div>
                        <h1 className="text-xl font-semibold">{product.name}</h1>
                        <p className="text-muted-foreground">SKU: {product.sku}</p>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    <div className="rounded-md border p-4">
                        <p className='text-sm text-muted-foreground'>Prix</p>
                        <p className='text-2xl font-semibold'>{Number(product.price).toFixed(2)} $</p>
                    </div>

                    <div className="rounded-md border p-4">
                        <p className='text-sm text-muted-foreground'>Stock actuel</p>
                        <p className='text-2xl font-semibold'>
                            <Badge
                            variant={product.quantity >0 ? 'secondary' : 'destructive'} className="text-base"
                            >
                                {product.quantity}
                            </Badge>
                        </p>
                    </div>

                    <div className="rounded-md border p-4">
                        <p className='text-sm text-muted-foreground'>Statut</p>
                        <p className='text-2xl font-semibold'>
                            {product.status === 'active' ? 'Actif' : 'Inactif'}
                        </p>
                    </div>

                </div>

                {product.description && (
                    <p className='text-muted-foreground'>{product.description}</p>
                    )}

                <div className="rounded-md border p-4 max-w-xl">
                    <h2 className="font-medium mb-3">Ajouter un mouvement de stock</h2>
                    <form onSubmit={submit} className="grid grid-cols-3 gap-3 items-end">
                        <div className="grid gap-2">
                            <Label htmlFor="type">Type</Label>
                            <Select
                                value={data.type}
                                onValueChange={(value) =>
                                    setData("type", value as "in" | "out")
                                }
                            >
                                <SelectTrigger id="type">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="in">Entrer</SelectItem>
                                    <SelectItem value="out">Sortie</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="quantity">Quantité</Label>
                            <Input
                                id="quantity"
                                type="number"
                                min={1}
                                value={data.quantity}
                                onChange={(e) => setData("quantity", Number(e.target.value))}
                            />
                            {errors.quantity && (
                                <p className="text-sm text-destructive">{errors.quantity}</p>
                            )}
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="reason">Motif</Label>
                            <Input
                                id="reason"
                                value={data.reason}
                                onChange={(e) => setData("reason", e.target.value)}
                                placeholder="Ex: TSH-COT-001"
                            />
                            {errors.reason && (
                                <p className="text-sm text-destructive">{errors.reason}</p>
                            )}
                        </div>

                        <Button type="submit" disabled={processing} className="col-span-3 w-fit">
                            Enregistrer le mouvement
                        </Button>

                    </form>
                </div>

                <div>
                    <h2 className="font-medium mb-3">Historique des Mouvements</h2>
                    <div className="rounded-md border">
                    <Table>


                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Quentity</TableHead>
                                <TableHead>Motif</TableHead>
                                <TableHead>Par</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {product.stock_movements.map((movement) => (
                                    <TableRow key={movement.id}>
                                        <TableCell>{new Date(movement.created_at).toLocaleString('fr-FR')}</TableCell>
                                        <TableCell>
                                            {movement.type == 'in' ? (
                                                <span className="text-green-600">Entrer</span>
                                            ) : (
                                                <span className="text-red-600">Sortie</span>
                                            )}
                                        </TableCell>
                                        <TableCell>{movement.quantity}</TableCell>
                                        <TableCell>{movement.reason ?? "--"}</TableCell>
                                        <TableCell>{movement.user?.name ?? "--"}</TableCell>
                                    </TableRow>

                            ))}
                            {product.stock_movements.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} className='text-center text-muted-foreground'>
                                        Aucun mouvement enregistrer.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                    </div>
                </div>

            </div>

        </AppLayout>
    );
}

