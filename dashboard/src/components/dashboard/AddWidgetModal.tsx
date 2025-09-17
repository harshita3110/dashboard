import { useState } from "react";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { availableWidgets } from "@/data/initialData";
import { Widget } from "@/types/dashboard";

interface AddWidgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddWidget: (widget: Omit<Widget, 'id'>) => void;
  categoryId: string;
}

export function AddWidgetModal({
  isOpen,
  onClose,
  onAddWidget,
  categoryId
}: AddWidgetModalProps) {
  const [activeTab, setActiveTab] = useState<Widget['type']>("CSPM");
  const [customName, setCustomName] = useState("");
  const [customText, setCustomText] = useState("");
  const [selectedWidgets, setSelectedWidgets] = useState<Set<string>>(new Set());

  const filteredWidgets = availableWidgets.filter(widget => widget.type === activeTab);

  const handleWidgetToggle = (widgetName: string) => {
    const newSelected = new Set(selectedWidgets);
    if (newSelected.has(widgetName)) {
      newSelected.delete(widgetName);
    } else {
      newSelected.add(widgetName);
    }
    setSelectedWidgets(newSelected);
  };

  const handleAddCustomWidget = () => {
    if (!customName.trim() || !customText.trim()) return;
    
    onAddWidget({
      name: customName.trim(),
      text: customText.trim(),
      type: activeTab
    });
    
    setCustomName("");
    setCustomText("");
  };

  const handleAddSelectedWidgets = () => {
    selectedWidgets.forEach(widgetName => {
      const widget = availableWidgets.find(w => w.name === widgetName);
      if (widget) {
        onAddWidget(widget);
      }
    });
    setSelectedWidgets(new Set());
  };

  const handleConfirm = () => {
    handleAddSelectedWidgets();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">Add Widget</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-muted-foreground">
            Personalise your dashboard by adding the following widget
          </p>
        </DialogHeader>

        <div className="overflow-y-auto">
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as Widget['type'])}>
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="CSPM">CSPM</TabsTrigger>
              <TabsTrigger value="CWPP">CWPP</TabsTrigger>
              <TabsTrigger value="Image">Image</TabsTrigger>
              <TabsTrigger value="Registry">Ticket</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-4">
              {/* Available Widgets */}
              <div className="space-y-3">
                {filteredWidgets.map((widget) => (
                  <div key={widget.name} className="flex items-center space-x-3">
                    <Checkbox
                      id={widget.name}
                      checked={selectedWidgets.has(widget.name)}
                      onCheckedChange={() => handleWidgetToggle(widget.name)}
                    />
                    <div className="flex-1">
                      <Label 
                        htmlFor={widget.name} 
                        className="font-medium cursor-pointer"
                      >
                        {widget.name}
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">
                        {widget.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Custom Widget Section */}
              <div className="border-t pt-4 mt-6">
                <h3 className="font-medium mb-4">Create Custom Widget</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="custom-name">Widget Name</Label>
                    <Input
                      id="custom-name"
                      placeholder="Enter widget name..."
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="custom-text">Widget Content</Label>
                    <Textarea
                      id="custom-text"
                      placeholder="Enter widget content..."
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      rows={3}
                    />
                  </div>
                  <Button
                    onClick={handleAddCustomWidget}
                    disabled={!customName.trim() || !customText.trim()}
                    variant="outline"
                    className="w-full"
                  >
                    Add Custom Widget
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleConfirm}
            disabled={selectedWidgets.size === 0}
            className="bg-primary hover:bg-primary-hover"
          >
            Confirm
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}