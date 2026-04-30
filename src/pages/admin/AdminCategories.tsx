import { useState, useEffect } from "react";
import { Plus, ChevronDown, ChevronRight, Edit, Trash2, FolderTree, Search, Eye, EyeOff, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { admin } from "@/lib/api";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function AdminCategories() {
  const [mainCategories, setMainCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedMain, setExpandedMain] = useState<string[]>([]);
  const [expandedSub, setExpandedSub] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const [editItem, setEditItem] = useState<{ id: string, name: string, type: string } | null>(null);
  const [deleteItem, setDeleteItem] = useState<{ id: string, name: string, type: string } | null>(null);
  const [editName, setEditName] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const [addMainOpen, setAddMainOpen] = useState(false);
  const [addMainName, setAddMainName] = useState("");
  const [addMainIcon, setAddMainIcon] = useState("");

  const [addSubOpen, setAddSubOpen] = useState(false);
  const [addSubParent, setAddSubParent] = useState("");
  const [addSubName, setAddSubName] = useState("");

  const [addMicroOpen, setAddMicroOpen] = useState(false);
  const [addMicroParent, setAddMicroParent] = useState("");
  const [addMicroSub, setAddMicroSub] = useState("");
  const [addMicroName, setAddMicroName] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await admin.getCategories();
        const data = response.data?.categories || response.data || [];
        setMainCategories(data);
        if (data.length > 0) {
          setExpandedMain([data[0].id || data[0]._id]);
        }
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch categories");
        setMainCategories([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const getCatId = (cat: any) => cat.id || cat._id;

  const toggleMain = (id: string) => {
    setExpandedMain((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleEditClick = (id: string, name: string, type: string) => {
    setEditItem({ id, name, type });
    setEditName(name);
  };

  const handleDeleteClick = (id: string, name: string, type: string) => {
    setDeleteItem({ id, name, type });
  };

  const confirmDelete = async () => {
    if (!deleteItem) return;
    setActionLoading(true);
    try {
      // If we only have deleteCategory for main categories, we might need a separate logic
      // Assuming admin.deleteCategory works for whatever id we pass
      await admin.deleteCategory(deleteItem.id);

      // Update UI optimistically or re-fetch
      const fetchCategories = async () => {
        const response = await admin.getCategories();
        setMainCategories(response.data?.categories || response.data || []);
      };
      await fetchCategories();

      toast({ title: "Success", description: `${deleteItem.name} deleted successfully.` });
    } catch (err: any) {
      toast({ title: "Error", description: err.response?.data?.message || "Failed to delete category.", variant: "destructive" });
    } finally {
      setActionLoading(false);
      setDeleteItem(null);
    }
  };

  const confirmEdit = async () => {
    if (!editItem) return;
    if (!editName.trim()) {
      toast({ title: "Error", description: "Name cannot be empty.", variant: "destructive" });
      return;
    }
    setActionLoading(true);
    try {
      await admin.updateCategory(editItem.id, { name: editName });

      const fetchCategories = async () => {
        const response = await admin.getCategories();
        setMainCategories(response.data?.categories || response.data || []);
      };
      await fetchCategories();

      toast({ title: "Success", description: "Category updated successfully." });
    } catch (err: any) {
      toast({ title: "Error", description: err.response?.data?.message || "Failed to edit category.", variant: "destructive" });
    } finally {
      setActionLoading(false);
      setEditItem(null);
    }
  };

  const toggleSub = (id: string) => {
    setExpandedSub((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleAddMain = async () => {
    if (!addMainName.trim()) {
      return toast({ title: "Error", description: "Name is required", variant: "destructive" });
    }
    setActionLoading(true);
    try {
      await admin.createCategory({ name: addMainName, icon: addMainIcon });
      toast({ title: "Success", description: "Main category added successfully" });
      setAddMainOpen(false);
      setAddMainName("");
      setAddMainIcon("");
      const response = await admin.getCategories();
      setMainCategories(response.data?.categories || response.data || []);
    } catch (err: any) {
      toast({ title: "Error", description: err.response?.data?.message || "Failed to add category", variant: "destructive" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleAddSub = async () => {
    if (!addSubParent || !addSubName.trim()) {
      return toast({ title: "Error", description: "Main category and name are required", variant: "destructive" });
    }
    setActionLoading(true);
    try {
      await admin.createCategory({ name: addSubName, type: 'sub', parentId: addSubParent });
      toast({ title: "Success", description: "Sub-category added successfully" });
      setAddSubOpen(false);
      setAddSubParent("");
      setAddSubName("");
      const response = await admin.getCategories();
      setMainCategories(response.data?.categories || response.data || []);
    } catch (err: any) {
      toast({ title: "Error", description: err.response?.data?.message || "Failed to add category", variant: "destructive" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleAddMicro = async () => {
    if (!addMicroSub || !addMicroName.trim()) {
      return toast({ title: "Error", description: "Sub-category and name are required", variant: "destructive" });
    }
    setActionLoading(true);
    try {
      await admin.createCategory({
        name: addMicroName,
        type: 'micro',
        mainCategoryId: addMicroParent,
        subCategoryId: addMicroSub
      });
      toast({ title: "Success", description: "Micro-category added successfully" });
      setAddMicroOpen(false);
      setAddMicroParent("");
      setAddMicroSub("");
      setAddMicroName("");
      const response = await admin.getCategories();
      setMainCategories(response.data?.categories || response.data || []);
    } catch (err: any) {
      toast({ title: "Error", description: err.response?.data?.message || "Failed to add category", variant: "destructive" });
    } finally {
      setActionLoading(false);
    }
  };

  const filteredCategories = mainCategories.filter((main) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    if (main.name.toLowerCase().includes(query)) return true;
    return main.subCategories?.some(
      (sub: any) =>
        sub.name.toLowerCase().includes(query) ||
        sub.microCategories?.some((micro: any) =>
          micro.name.toLowerCase().includes(query)
        )
    );
  });

  const totalMainCategories = mainCategories.length;
  const totalSubCategories = mainCategories.reduce(
    (acc, main) => acc + (main.subCategories?.length || 0),
    0
  );
  const totalMicroCategories = mainCategories.reduce(
    (acc, main) =>
      acc +
      (main.subCategories?.reduce(
        (subAcc: number, sub: any) => subAcc + (sub.microCategories?.length || 0),
        0
      ) || 0),
    0
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64" data-testid="loading-categories">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Loading categories...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4" data-testid="error-categories">
        <p className="text-destructive">{error}</p>
        <Button variant="outline" onClick={() => window.location.reload()} data-testid="button-retry-categories">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-categories-title">Category Management</h1>
          <p className="text-muted-foreground">
            Manage 3-level category hierarchy for frontend display
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Dialog open={addMainOpen} onOpenChange={setAddMainOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2" data-testid="button-add-main-category">
                <Plus className="h-4 w-4" /> Main Category
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Main Category</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    placeholder="e.g., Men, Women, Kids"
                    value={addMainName}
                    onChange={(e) => setAddMainName(e.target.value)}
                    data-testid="input-main-category-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Icon</Label>
                  <Select value={addMainIcon} onValueChange={setAddMainIcon}>
                    <SelectTrigger data-testid="select-main-category-icon">
                      <SelectValue placeholder="Select icon" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="User">User</SelectItem>
                      <SelectItem value="Users">Users</SelectItem>
                      <SelectItem value="Baby">Baby</SelectItem>
                      <SelectItem value="Home">Home</SelectItem>
                      <SelectItem value="Sparkles">Sparkles</SelectItem>
                      <SelectItem value="Smartphone">Smartphone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  className="w-full"
                  onClick={handleAddMain}
                  disabled={actionLoading}
                  data-testid="button-submit-main-category"
                >
                  {actionLoading ? "Adding..." : "Add Main Category"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={addSubOpen} onOpenChange={setAddSubOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2" data-testid="button-add-sub-category">
                <Plus className="h-4 w-4" /> Sub-Category
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Sub-Category</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Main Category</Label>
                  <Select value={addSubParent} onValueChange={setAddSubParent}>
                    <SelectTrigger data-testid="select-parent-main-category">
                      <SelectValue placeholder="Select main category" />
                    </SelectTrigger>
                    <SelectContent>
                      {mainCategories.map((main) => (
                        <SelectItem key={getCatId(main)} value={getCatId(main)}>
                          {main.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Sub-Category Name</Label>
                  <Input
                    placeholder="e.g., Topwear, Footwear"
                    value={addSubName}
                    onChange={(e) => setAddSubName(e.target.value)}
                    data-testid="input-sub-category-name"
                  />
                </div>
                <Button
                  className="w-full"
                  onClick={handleAddSub}
                  disabled={actionLoading}
                  data-testid="button-submit-sub-category"
                >
                  {actionLoading ? "Adding..." : "Add Sub-Category"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={addMicroOpen} onOpenChange={setAddMicroOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-primary hover:bg-primary/90 text-white" data-testid="button-add-micro-category">
                <Plus className="h-4 w-4" /> Micro-Category
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Micro-Category (Specific Item)</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Main Category</Label>
                  <Select value={addMicroParent} onValueChange={(val) => {
                    setAddMicroParent(val);
                    setAddMicroSub(""); // Reset sub-category when main changes
                  }}>
                    <SelectTrigger data-testid="select-micro-main-category">
                      <SelectValue placeholder="Select main category" />
                    </SelectTrigger>
                    <SelectContent>
                      {mainCategories.map((main) => (
                        <SelectItem key={getCatId(main)} value={getCatId(main)}>
                          {main.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Sub-Category</Label>
                  <Select value={addMicroSub} onValueChange={setAddMicroSub} disabled={!addMicroParent}>
                    <SelectTrigger data-testid="select-micro-sub-category">
                      <SelectValue placeholder="Select sub-category" />
                    </SelectTrigger>
                    <SelectContent>
                      {mainCategories
                        .find(m => getCatId(m) === addMicroParent)?.subCategories?.map((sub: any) => (
                          <SelectItem key={sub.id || sub._id} value={sub.id || sub._id}>
                            {sub.name}
                          </SelectItem>
                        ))
                      }
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Micro-Category Name</Label>
                  <Input
                    placeholder="e.g., T-Shirts, Jeans, Sneakers"
                    value={addMicroName}
                    onChange={(e) => setAddMicroName(e.target.value)}
                    data-testid="input-micro-category-name"
                  />
                </div>
                <Button
                  className="w-full"
                  onClick={handleAddMicro}
                  disabled={actionLoading}
                  data-testid="button-submit-micro-category"
                >
                  {actionLoading ? "Adding..." : "Add Micro-Category"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary" data-testid="text-main-categories-count">{totalMainCategories}</div>
              <div className="text-sm text-muted-foreground">Main Categories</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600" data-testid="text-sub-categories-count">{totalSubCategories}</div>
              <div className="text-sm text-muted-foreground">Sub-Categories</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600" data-testid="text-micro-categories-count">{totalMicroCategories}</div>
              <div className="text-sm text-muted-foreground">Micro-Categories</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search categories..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
          data-testid="input-search-categories"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderTree className="h-5 w-5" />
            Category Hierarchy
            <Badge variant="outline" className="ml-2">
              Main → Sub → Micro
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredCategories.map((mainCat) => (
              <div
                key={getCatId(mainCat)}
                className="border border-border rounded-lg overflow-hidden"
                data-testid={`category-main-${getCatId(mainCat)}`}
              >
                <div
                  className="flex items-center justify-between p-3 bg-primary/10 cursor-pointer hover:bg-primary/20"
                  onClick={() => toggleMain(getCatId(mainCat))}
                  data-testid={`button-toggle-main-${getCatId(mainCat)}`}
                >
                  <div className="flex items-center gap-2">
                    {expandedMain.includes(getCatId(mainCat)) ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                    <span className="font-bold text-lg">{mainCat.name}</span>
                    <Badge variant="secondary">
                      {mainCat.subCategories?.length || 0} sub-categories
                    </Badge>
                  </div>
                  <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="icon" className="h-7 w-7" data-testid={`button-view-main-${getCatId(mainCat)}`}>
                      <Eye className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      data-testid={`button-edit-main-${getCatId(mainCat)}`}
                      onClick={() => handleEditClick(getCatId(mainCat), mainCat.name, 'main')}
                    >
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive"
                      data-testid={`button-delete-main-${getCatId(mainCat)}`}
                      onClick={() => handleDeleteClick(getCatId(mainCat), mainCat.name, 'main')}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {expandedMain.includes(getCatId(mainCat)) && (
                  <div className="pl-6">
                    {(mainCat.subCategories || []).map((subCat: any) => (
                      <div key={subCat.id || subCat._id}>
                        <div
                          className="flex items-center justify-between p-3 border-t border-border cursor-pointer hover:bg-muted/30 bg-muted/10"
                          onClick={() => toggleSub(subCat.id || subCat._id)}
                          data-testid={`button-toggle-sub-${subCat.id || subCat._id}`}
                        >
                          <div className="flex items-center gap-2">
                            {expandedSub.includes(subCat.id || subCat._id) ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronRight className="h-4 w-4" />
                            )}
                            <span className="font-semibold">{subCat.name}</span>
                            <Badge variant="outline" className="text-xs">
                              {subCat.microCategories?.length || 0} items
                            </Badge>
                          </div>
                          <div
                            className="flex gap-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7"
                              data-testid={`button-edit-sub-${subCat.id || subCat._id}`}
                              onClick={() => handleEditClick(subCat.id || subCat._id, subCat.name, 'sub')}
                            >
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 text-destructive"
                              data-testid={`button-delete-sub-${subCat.id || subCat._id}`}
                              onClick={() => handleDeleteClick(subCat.id || subCat._id, subCat.name, 'sub')}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>

                        {expandedSub.includes(subCat.id || subCat._id) && (
                          <div className="pl-6 bg-background">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 p-3">
                              {(subCat.microCategories || []).map((micro: any) => (
                                <div
                                  key={micro.id || micro._id}
                                  className="flex items-center justify-between p-2 border border-border rounded-md hover:bg-muted/20"
                                  data-testid={`micro-category-${micro.id || micro._id}`}
                                >
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm">{micro.name}</span>
                                    <span className="text-xs text-muted-foreground">
                                      ({micro.listingCount || 0})
                                    </span>
                                  </div>
                                  <div className="flex gap-1">
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className="h-6 w-6"
                                      data-testid={`button-edit-micro-${micro.id || micro._id}`}
                                      onClick={() => handleEditClick(micro.id || micro._id, micro.name, 'micro')}
                                    >
                                      <Edit className="h-3 w-3" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className="h-6 w-6 text-destructive"
                                      data-testid={`button-delete-micro-${micro.id || micro._id}`}
                                      onClick={() => handleDeleteClick(micro.id || micro._id, micro.name, 'micro')}
                                    >
                                      <Trash2 className="h-3 w-3" />
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Category Overview Table</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-testid="table-category-overview">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-semibold">Main Category</th>
                  <th className="text-left p-3 font-semibold">Sub-Category</th>
                  <th className="text-left p-3 font-semibold">Micro-Categories (Specific Items)</th>
                </tr>
              </thead>
              <tbody>
                {mainCategories.flatMap((main) =>
                  (main.subCategories || []).map((sub: any, subIndex: number) => (
                    <tr
                      key={sub.id || sub._id}
                      className="border-b border-border hover:bg-muted/30"
                    >
                      <td className="p-3 font-medium">
                        {subIndex === 0 ? main.name : ""}
                      </td>
                      <td className="p-3">{sub.name}</td>
                      <td className="p-3 text-muted-foreground">
                        {(sub.microCategories || []).map((m: any) => m.name).join(", ")}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      <Dialog open={!!editItem} onOpenChange={(open) => !open && setEditItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Category name"
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setEditItem(null)}>Cancel</Button>
              <Button
                onClick={confirmEdit}
                className="bg-primary text-white"
                disabled={actionLoading}
              >
                {actionLoading ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleteItem} onOpenChange={(open) => !open && setDeleteItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Category</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <p>Are you sure you want to delete <span className="font-bold">{deleteItem?.name}</span>?</p>
            <p className="text-sm text-muted-foreground mt-2">
              This action cannot be undone. All related sub-categories or items might be affected.
            </p>
            <div className="flex gap-2 justify-end mt-4">
              <Button variant="outline" onClick={() => setDeleteItem(null)}>Cancel</Button>
              <Button
                onClick={confirmDelete}
                variant="destructive"
                disabled={actionLoading}
              >
                {actionLoading ? "Deleting..." : "Delete"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
