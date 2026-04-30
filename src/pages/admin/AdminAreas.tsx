import { useState, useEffect } from "react";
import { MapPin, Plus, ChevronDown, ChevronRight, Building, Map, Hash, Edit, Trash2, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { admin } from "@/lib/api";

export default function AdminAreas() {
  const [states, setStates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedStates, setExpandedStates] = useState<string[]>([]);
  const [expandedCities, setExpandedCities] = useState<string[]>([]);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [addType, setAddType] = useState<"state" | "city" | "area">("state");

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        setLoading(true);
        const response = await admin.getLocations();
        const data = response.data?.data || response.data || [];
        setStates(data);
        if (data.length > 0) {
          setExpandedStates([data[0]._id || data[0].id || "st1"]);
          const firstCities = data[0]?.cities || [];
          if (firstCities.length > 0) {
            setExpandedCities([firstCities[0]._id || firstCities[0].id || "city1"]);
          }
        }
        setError(null);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load locations");
        setStates([]);
      } finally {
        setLoading(false);
      }
    };
    fetchLocations();
  }, []);

  const toggleState = (stateId: string) => {
    setExpandedStates((prev) =>
      prev.includes(stateId) ? prev.filter((id) => id !== stateId) : [...prev, stateId]
    );
  };

  const toggleCity = (cityId: string) => {
    setExpandedCities((prev) =>
      prev.includes(cityId) ? prev.filter((id) => id !== cityId) : [...prev, cityId]
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64" data-testid="loading-areas">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Loading locations...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4" data-testid="error-areas">
        <p className="text-destructive">{error}</p>
        <Button onClick={() => window.location.reload()} data-testid="button-retry-areas">Retry</Button>
      </div>
    );
  }

  const totalListings = states.reduce(
    (sum, state) => sum + (state.cities || []).reduce(
      (citySum: number, city: any) => citySum + (city.areas || []).reduce((areaSum: number, area: any) => areaSum + (area.listingCount || 0), 0), 0
    ), 0
  );

  const totalAreas = states.reduce(
    (sum, state) => sum + (state.cities || []).reduce((citySum: number, city: any) => citySum + (city.areas || []).length, 0), 0
  );

  const totalCities = states.reduce((sum, state) => sum + (state.cities || []).length, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-areas-title">Areas, Cities & Pincode</h1>
          <p className="text-muted-foreground">Manage service locations and delivery areas</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="gap-2" data-testid="button-add-location">
              <Plus className="h-4 w-4" />
              Add Location
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Location</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="flex gap-2">
                <Button
                  variant={addType === "state" ? "default" : "outline"}
                  onClick={() => setAddType("state")}
                  size="sm"
                  data-testid="button-type-state"
                >
                  State
                </Button>
                <Button
                  variant={addType === "city" ? "default" : "outline"}
                  onClick={() => setAddType("city")}
                  size="sm"
                  data-testid="button-type-city"
                >
                  City
                </Button>
                <Button
                  variant={addType === "area" ? "default" : "outline"}
                  onClick={() => setAddType("area")}
                  size="sm"
                  data-testid="button-type-area"
                >
                  Area
                </Button>
              </div>

              {addType === "state" && (
                <div className="space-y-2">
                  <Label>State Name</Label>
                  <Input placeholder="Enter state name" data-testid="input-state-name" />
                </div>
              )}

              {addType === "city" && (
                <>
                  <div className="space-y-2">
                    <Label>Select State</Label>
                    <Input placeholder="Select state" data-testid="input-select-state" />
                  </div>
                  <div className="space-y-2">
                    <Label>City Name</Label>
                    <Input placeholder="Enter city name" data-testid="input-city-name" />
                  </div>
                </>
              )}

              {addType === "area" && (
                <>
                  <div className="space-y-2">
                    <Label>Select City</Label>
                    <Input placeholder="Select city" data-testid="input-select-city" />
                  </div>
                  <div className="space-y-2">
                    <Label>Area Name</Label>
                    <Input placeholder="Enter area name" data-testid="input-area-name" />
                  </div>
                  <div className="space-y-2">
                    <Label>Pincode</Label>
                    <Input placeholder="Enter pincode" data-testid="input-pincode" />
                  </div>
                </>
              )}

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowAddDialog(false)} data-testid="button-cancel-location">Cancel</Button>
                <Button onClick={() => setShowAddDialog(false)} data-testid="button-save-location">Add Location</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Map className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">States</p>
              <p className="text-xl font-bold" data-testid="text-states-count">{states.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Building className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Cities</p>
              <p className="text-xl font-bold" data-testid="text-cities-count">{totalCities}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 bg-green-500/10 rounded-lg">
              <MapPin className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Areas</p>
              <p className="text-xl font-bold" data-testid="text-areas-count">{totalAreas}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Hash className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Listings</p>
              <p className="text-xl font-bold" data-testid="text-listings-count">{totalListings.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Location Hierarchy</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {states.length === 0 ? (
              <p className="text-center text-muted-foreground py-8" data-testid="text-no-locations">No locations found</p>
            ) : (
              states.map((state) => {
                const stateId = state._id || state.id;
                return (
                  <Collapsible
                    key={stateId}
                    open={expandedStates.includes(stateId)}
                    onOpenChange={() => toggleState(stateId)}
                  >
                    <CollapsibleTrigger asChild>
                      <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted" data-testid={`trigger-state-${stateId}`}>
                        <div className="flex items-center gap-2">
                          {expandedStates.includes(stateId) ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                          <Map className="h-4 w-4 text-primary" />
                          <span className="font-medium">{state.name}</span>
                          <Badge variant="secondary">{(state.cities || []).length} cities</Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon" data-testid={`button-edit-state-${stateId}`}>
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CollapsibleTrigger>

                    <CollapsibleContent className="pl-6 pt-2 space-y-2">
                      {(state.cities || []).map((city: any) => {
                        const cityId = city._id || city.id;
                        return (
                          <Collapsible
                            key={cityId}
                            open={expandedCities.includes(cityId)}
                            onOpenChange={() => toggleCity(cityId)}
                          >
                            <CollapsibleTrigger asChild>
                              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50" data-testid={`trigger-city-${cityId}`}>
                                <div className="flex items-center gap-2">
                                  {expandedCities.includes(cityId) ? (
                                    <ChevronDown className="h-4 w-4" />
                                  ) : (
                                    <ChevronRight className="h-4 w-4" />
                                  )}
                                  <Building className="h-4 w-4 text-blue-500" />
                                  <span className="font-medium">{city.name}</span>
                                  <Badge variant="outline">{(city.areas || []).length} areas</Badge>
                                </div>
                                <div className="flex gap-2">
                                  <Button variant="ghost" size="icon" data-testid={`button-edit-city-${cityId}`}>
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </CollapsibleTrigger>

                            <CollapsibleContent className="pl-6 pt-2 space-y-1">
                              {(city.areas || []).map((area: any) => {
                                const areaId = area._id || area.id;
                                return (
                                  <div
                                    key={areaId}
                                    className="flex items-center justify-between p-2 pl-4 rounded-lg hover:bg-muted/30"
                                    data-testid={`row-area-${areaId}`}
                                  >
                                    <div className="flex items-center gap-2">
                                      <MapPin className="h-4 w-4 text-green-500" />
                                      <span>{area.name}</span>
                                      <Badge variant="secondary" className="text-xs">{area.pincode}</Badge>
                                      <span className="text-xs text-muted-foreground">
                                        {area.listingCount || 0} listings
                                      </span>
                                    </div>
                                    <div className="flex gap-1">
                                      <Button variant="ghost" size="icon" data-testid={`button-edit-area-${areaId}`}>
                                        <Edit className="h-3 w-3" />
                                      </Button>
                                      <Button variant="ghost" size="icon" className="text-destructive" data-testid={`button-delete-area-${areaId}`}>
                                        <Trash2 className="h-3 w-3" />
                                      </Button>
                                    </div>
                                  </div>
                                );
                              })}
                            </CollapsibleContent>
                          </Collapsible>
                        );
                      })}
                    </CollapsibleContent>
                  </Collapsible>
                );
              })
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
