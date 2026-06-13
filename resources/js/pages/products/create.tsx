import AppLayout from "@/layouts/app-layout";
import { Head, Link, useForm } from "@inertiajs/react";
import { BreadcrumbItem } from "@/types";
import { FormEventHandler } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { ArrowLeft, LoaderCircle } from "lucide-react";


const breadcrumbs: BreadcrumbItem[] = [
    {title: 'Produits', href: '/products'},
    {title: 'Nouveau', href: '/products/create'},
]
export default function ProductCreate(){
    const {data, setData, post, processing, errors } = useForm({
        name: '',
        sku: '',
        price: '',
        quantity: 0,
        status: 'active' as 'active' | 'inactive',
        description: ''
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/products', {forceFormData: true})
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Nouveau produit" />

            <div className="flex flex-col gap-4 p-4 max-w-2xl">
                <div className="flex items-center gap-2">
                    <Button asChild variant="ghost" size="icon">
                        <Link href="/products">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Nouveau produit</h1>
                        <p className="text-sm text-muted-foreground">
                            Ajoutez un nouveau produit à votre catalogue
                        </p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Informations du produit</CardTitle>
                        <CardDescription>
                            Renseignez les détails ci-dessous puis enregistrez.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="flex flex-col gap-6">
                            {/* Nom */}
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nom du produit</Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData("name", e.target.value)}
                                    placeholder="Ex: T-shirt coton bio"
                                    autoFocus
                                />
                                {errors.name && (
                                    <p className="text-sm text-destructive">{errors.name}</p>
                                )}
                            </div>

                            {/* SKU */}
                            <div className="grid gap-2">
                                <Label htmlFor="sku">SKU</Label>
                                <Input
                                    id="sku"
                                    value={data.sku}
                                    onChange={(e) => setData("sku", e.target.value)}
                                    placeholder="Ex: TSH-COT-001"
                                />
                                {errors.sku && (
                                    <p className="text-sm text-destructive">{errors.sku}</p>
                                )}
                            </div>

                            {/* Prix + Quantité */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="price">Prix (Ar)</Label>
                                    <Input
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.price}
                                        onChange={(e) => setData("price", e.target.value)}
                                        placeholder="0.00"
                                    />
                                    {errors.price && (
                                        <p className="text-sm text-destructive">{errors.price}</p>
                                    )}
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="quantity">Quantité en stock</Label>
                                    <Input
                                        id="quantity"
                                        type="number"
                                        min="0"
                                        value={data.quantity}
                                        onChange={(e) => setData("quantity", Number(e.target.value))}
                                    />
                                    {errors.quantity && (
                                        <p className="text-sm text-destructive">{errors.quantity}</p>
                                    )}
                                </div>
                            </div>

                            {/* Statut */}
                            <div className="grid gap-2">
                                <Label htmlFor="status">Statut</Label>
                                <Select
                                    value={data.status}
                                    onValueChange={(value) =>
                                        setData("status", value as "active" | "inactive")
                                    }
                                >
                                    <SelectTrigger id="status">
                                        <SelectValue placeholder="Sélectionner un statut" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="active">Actif</SelectItem>
                                        <SelectItem value="inactive">Inactif</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.status && (
                                    <p className="text-sm text-destructive">{errors.status}</p>
                                )}
                            </div>

                            {/* Description */}
                            <div className="grid gap-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData("description", e.target.value)}
                                    placeholder="Décrivez le produit..."
                                    rows={4}
                                />
                                {errors.description && (
                                    <p className="text-sm text-destructive">{errors.description}</p>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-end gap-2 pt-2">
                                <Button asChild variant="outline" type="button">
                                    <Link href="/products">Annuler</Link>
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing && (
                                        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                                    )}
                                    Créer le produit
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
