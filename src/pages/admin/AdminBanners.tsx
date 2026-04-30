import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Loader2, Play, Pause } from "lucide-react";
import { toast } from "sonner";
import { admin } from "@/lib/api";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import ImageUploader from "@/components/ui/ImageUploader";



export default function AdminBanners() {
    const [banners, setBanners] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBanner, setEditingBanner] = useState<any>(null);

    const [formData, setFormData] = useState({
        title: "",
        subtitle: "",
        offerText: "Savings Worth Crushing On",
        offer: "",
        cta: "Shop Now",
        image: "",
        gradient: "from-pink-500/90 to-purple-600/90",
        link: "/category/fashion",
        order: 0,
        isActive: true,
    });

    const fetchBanners = async () => {
        try {
            setLoading(true);
            const res = await admin.getBanners();
            setBanners(res.data || []);
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Failed to load banners");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBanners();
    }, []);

    const openAddModal = () => {
        setEditingBanner(null);
        setFormData({
            title: "",
            subtitle: "",
            offerText: "Savings Worth Crushing On",
            offer: "",
            cta: "Shop Now",
            image: "",
            gradient: "from-pink-500/90 to-purple-600/90",
            link: "/category/fashion",
            order: 0,
            isActive: true,
        });
        setIsModalOpen(true);
    };

    const openEditModal = (banner: any) => {
        setEditingBanner(banner);
        setFormData({
            title: banner.title,
            subtitle: banner.subtitle,
            offerText: banner.offerText || "Savings Worth Crushing On",
            offer: banner.offer,
            cta: banner.cta || "Shop Now",
            image: banner.image,
            gradient: banner.gradient ?? "from-pink-500/90 to-purple-600/90",
            link: banner.link || "/category/fashion",
            order: banner.order || 0,
            isActive: banner.isActive,
        });
        setIsModalOpen(true);
    };



    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this banner?")) return;
        try {
            await admin.deleteBanner(id);
            toast.success("Banner deleted successfully");
            fetchBanners();
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Failed to delete banner");
        }
    };

    const handleToggleActive = async (banner: any) => {
        try {
            await admin.updateBanner(banner._id, { isActive: !banner.isActive });
            toast.success(`Banner ${!banner.isActive ? "activated" : "deactivated"}`);
            fetchBanners();
        } catch (error: any) {
            toast.error("Failed to toggle status");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingBanner) {
                await admin.updateBanner(editingBanner._id, formData);
                toast.success("Banner updated successfully");
            } else {
                await admin.createBanner(formData);
                toast.success("Banner created successfully");
            }
            setIsModalOpen(false);
            fetchBanners();
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to save banner");
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center p-12">
                <Loader2 className="w-8 h-8 animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Hero Banners</h1>
                    <p className="text-muted-foreground">Upload and manage homepage banners directly</p>
                </div>
                <Button onClick={openAddModal}>
                    <Plus className="w-4 h-4 mr-2" /> Add New Banner
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {banners.map((banner) => (
                    <Card key={banner._id}>
                        <div className="flex flex-col md:flex-row h-full">
                            {/* Image preview */}
                            <div
                                className="w-full md:w-1/3 min-h-[160px] relative rounded-t-lg md:rounded-l-lg md:rounded-tr-none flex-shrink-0 bg-cover bg-center"
                                style={{ backgroundImage: `url(${banner.image})` }}
                            >
                                <div className={cn("absolute inset-0 opacity-80", banner.gradient ? `bg-gradient-to-r ${banner.gradient}` : "")} />
                                <div className="absolute inset-0 p-4 flex flex-col justify-center">
                                    <p className="text-white font-bold text-lg leading-tight shadow-sm w-fit bg-black/20 px-2 py-1 rounded">{banner.title}</p>
                                    <p className="text-white font-bold text-3xl mt-4">{banner.offer}</p>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="p-6 flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-xl font-semibold mb-2">{banner.title} <span className="text-sm font-normal text-muted-foreground">({banner.subtitle})</span></h3>
                                        <Badge variant={banner.isActive ? "default" : "secondary"}>
                                            {banner.isActive ? "Active" : "Inactive"}
                                        </Badge>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 text-sm mt-4">
                                        <div>
                                            <p className="text-muted-foreground mb-1">Highlight Offer</p>
                                            <p className="font-medium">{banner.offer}</p>
                                        </div>
                                        <div>
                                            <p className="text-muted-foreground mb-1">Button text & Link</p>
                                            <p className="font-medium">{banner.cta} → {banner.link}</p>
                                        </div>
                                        <div>
                                            <p className="text-muted-foreground mb-1">Display Order</p>
                                            <p className="font-medium">#{banner.order}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2 mt-4 pt-4 border-t">
                                    <Button variant="outline" size="sm" onClick={() => handleToggleActive(banner)}>
                                        {banner.isActive ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                                        {banner.isActive ? "Pause" : "Activate"}
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => openEditModal(banner)}>
                                        <Pencil className="w-4 h-4 mr-2" /> Edit/Upload Image
                                    </Button>
                                    <Button variant="destructive" size="sm" onClick={() => handleDelete(banner._id)}>
                                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}

                {banners.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground bg-muted/20 rounded-lg border border-dashed">
                        No banners found. Click "Add New Banner" to upload an image.
                    </div>
                )}
            </div>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{editingBanner ? "Edit Banner" : "Add New Banner"}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4 py-4">
                        <div className="grid grid-cols-2 gap-4">

                            <div className="col-span-2 space-y-2">
                                <ImageUploader
                                    label="Banner Image"
                                    value={formData.image}
                                    onChange={(url) => setFormData(prev => ({ ...prev, image: url }))}
                                    previewSize="lg"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Title (e.g. FASHION CARNIVAL)</Label>
                                <Input required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <Label>Subtitle (e.g. STARTS JAN 31)</Label>
                                <Input required value={formData.subtitle} onChange={e => setFormData({ ...formData, subtitle: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <Label>Small Offer Text</Label>
                                <Input required value={formData.offerText} onChange={e => setFormData({ ...formData, offerText: e.target.value })} placeholder="Savings Worth Crushing On" />
                            </div>
                            <div className="space-y-2">
                                <Label>Highlight Offer (e.g. 50-80% OFF)</Label>
                                <Input required value={formData.offer} onChange={e => setFormData({ ...formData, offer: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <Label>Button Text (CTA)</Label>
                                <Input value={formData.cta} onChange={e => setFormData({ ...formData, cta: e.target.value })} placeholder="Shop Now" />
                            </div>
                            <div className="space-y-2">
                                <Label>Button Link / URL</Label>
                                <Input value={formData.link} onChange={e => setFormData({ ...formData, link: e.target.value })} placeholder="/category/fashion" />
                            </div>
                            <div className="space-y-2 col-span-2">
                                <Label>CSS Gradient Overlay Classes (Optional)</Label>
                                <Input value={formData.gradient} onChange={e => setFormData({ ...formData, gradient: e.target.value })} placeholder="from-pink-500/90 to-purple-600/90" />
                                <p className="text-xs text-muted-foreground">Tailwind format. Reference: from-blue-500/90 to-indigo-600/90. Leave empty for no color overlay.</p>
                            </div>
                            <div className="space-y-2">
                                <Label>Display Order</Label>
                                <Input type="number" value={formData.order} onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })} />
                            </div>
                            <div className="space-y-2 flex items-center gap-2 pt-6">
                                <input type="checkbox" id="isActive" checked={formData.isActive} onChange={e => setFormData({ ...formData, isActive: e.target.checked })} className="w-4 h-4 cursor-pointer" />
                                <Label htmlFor="isActive" className="cursor-pointer mb-0">Active / Published</Label>
                            </div>
                        </div>

                        <DialogFooter className="mt-6">
                            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                            <Button type="submit">{editingBanner ? "Save Changes" : "Create Banner"}</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
