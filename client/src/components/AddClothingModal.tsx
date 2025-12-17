import { useState } from 'react';
import { X, Upload, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { colorOptions } from '@/lib/mockData';

interface AddClothingModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (item: {
    category: 'top' | 'bottom';
    type: string;
    color: string;
    warmth: number;
    formality: number;
    imageUrl: string;
  }) => void;
}

const topTypes = ['t-shirt', 'shirt', 'sweater', 'hoodie', 'blouse'];
const bottomTypes = ['jeans', 'pants', 'shorts', 'skirt'];

export default function AddClothingModal({ open, onClose, onAdd }: AddClothingModalProps) {
  const [category, setCategory] = useState<'top' | 'bottom'>('top');
  const [type, setType] = useState('');
  const [color, setColor] = useState('');
  const [warmth, setWarmth] = useState('2');
  const [formality, setFormality] = useState('2');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = () => {
    if (!type || !color) return;
    
    onAdd({
      category,
      type,
      color,
      warmth: parseInt(warmth),
      formality: parseInt(formality),
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'
    });
    
    setCategory('top');
    setType('');
    setColor('');
    setWarmth('2');
    setFormality('2');
    setImageUrl('');
    onClose();
  };

  const types = category === 'top' ? topTypes : bottomTypes;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-4">
        <DialogHeader>
          <DialogTitle>Add Clothing Item</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 pt-4">
          <div className="border-2 border-dashed border-border rounded-xl h-40 flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <div className="flex gap-4">
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
                <Camera className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
                <Upload className="h-5 w-5" />
              </Button>
            </div>
            <span className="text-sm">Take photo or upload</span>
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={category === 'top' ? 'default' : 'outline'}
                onClick={() => { setCategory('top'); setType(''); }}
                data-testid="category-top"
              >
                Top
              </Button>
              <Button
                variant={category === 'bottom' ? 'default' : 'outline'}
                onClick={() => { setCategory('bottom'); setType(''); }}
                data-testid="category-bottom"
              >
                Bottom
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger data-testid="select-type">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {types.map(t => (
                  <SelectItem key={t} value={t} className="capitalize">{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Color</Label>
            <Select value={color} onValueChange={setColor}>
              <SelectTrigger data-testid="select-color">
                <SelectValue placeholder="Select color" />
              </SelectTrigger>
              <SelectContent>
                {colorOptions.map(c => (
                  <SelectItem key={c.name} value={c.name}>
                    <div className="flex items-center gap-2">
                      <div 
                        className="h-4 w-4 rounded-full border border-border"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Warmth</Label>
              <Select value={warmth} onValueChange={setWarmth}>
                <SelectTrigger data-testid="select-warmth">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Light</SelectItem>
                  <SelectItem value="2">Medium</SelectItem>
                  <SelectItem value="3">Warm</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Formality</Label>
              <Select value={formality} onValueChange={setFormality}>
                <SelectTrigger data-testid="select-formality">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Casual</SelectItem>
                  <SelectItem value="2">Universal</SelectItem>
                  <SelectItem value="3">Formal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button 
            className="w-full h-12" 
            onClick={handleSubmit}
            disabled={!type || !color}
            data-testid="button-add-item"
          >
            Add to Wardrobe
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
