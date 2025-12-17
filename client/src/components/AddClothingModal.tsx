import { useState, useRef, useEffect } from 'react';
import { Upload, Camera, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import { useLanguage } from '@/contexts/LanguageContext';
import type { TranslationKey } from '@/lib/i18n';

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
  isLoading?: boolean;
  onSuccess?: () => void;
}

const topTypes: { value: string; labelKey: TranslationKey }[] = [
  { value: 't-shirt', labelKey: 'tshirt' },
  { value: 'shirt', labelKey: 'shirt' },
  { value: 'sweater', labelKey: 'sweater' },
  { value: 'hoodie', labelKey: 'hoodie' },
  { value: 'blouse', labelKey: 'blouse' }
];
const bottomTypes: { value: string; labelKey: TranslationKey }[] = [
  { value: 'jeans', labelKey: 'jeans' },
  { value: 'pants', labelKey: 'pants' },
  { value: 'shorts', labelKey: 'shorts' },
  { value: 'skirt', labelKey: 'skirt' }
];

export default function AddClothingModal({ open, onClose, onAdd, isLoading = false, onSuccess }: AddClothingModalProps) {
  const { t } = useLanguage();
  const [category, setCategory] = useState<'top' | 'bottom'>('top');
  const [type, setType] = useState('');
  const [color, setColor] = useState('');
  const [warmth, setWarmth] = useState('2');
  const [formality, setFormality] = useState('2');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setImageUrl(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!type || !color || isLoading) return;
    
    onAdd({
      category,
      type,
      color,
      warmth: parseInt(warmth),
      formality: parseInt(formality),
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'
    });
  };

  const resetForm = () => {
    setCategory('top');
    setType('');
    setColor('');
    setWarmth('2');
    setFormality('2');
    setImageUrl('');
    setImagePreview(null);
  };

  const [wasLoading, setWasLoading] = useState(false);

  useEffect(() => {
    if (wasLoading && !isLoading) {
      resetForm();
      onSuccess?.();
    }
    setWasLoading(isLoading);
  }, [isLoading]);

  const types = category === 'top' ? topTypes : bottomTypes;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-sm">
        <DialogHeader>
          <DialogTitle>{t('addClothingItem')}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 pt-4">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
            data-testid="input-file"
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handleFileChange}
            data-testid="input-camera"
          />
          
          <div 
            className="border-2 border-dashed border-border rounded-xl h-32 flex flex-col items-center justify-center gap-2 text-muted-foreground overflow-hidden"
          >
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
            ) : (
              <>
                <div className="flex gap-4">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-10 w-10 rounded-full"
                    onClick={() => cameraInputRef.current?.click()}
                    data-testid="button-camera"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-10 w-10 rounded-full"
                    onClick={() => fileInputRef.current?.click()}
                    data-testid="button-upload"
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-xs">{t('takePhotoOrUpload')}</span>
              </>
            )}
          </div>

          <div className="space-y-2">
            <Label>{t('category')}</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={category === 'top' ? 'default' : 'outline'}
                onClick={() => { setCategory('top'); setType(''); }}
                data-testid="category-top"
              >
                {t('top')}
              </Button>
              <Button
                variant={category === 'bottom' ? 'default' : 'outline'}
                onClick={() => { setCategory('bottom'); setType(''); }}
                data-testid="category-bottom"
              >
                {t('bottom')}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>{t('type')}</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger data-testid="select-type">
                <SelectValue placeholder={t('selectType')} />
              </SelectTrigger>
              <SelectContent>
                {types.map(item => (
                  <SelectItem key={item.value} value={item.value}>{t(item.labelKey)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>{t('color')}</Label>
            <Select value={color} onValueChange={setColor}>
              <SelectTrigger data-testid="select-color">
                <SelectValue placeholder={t('selectColor')} />
              </SelectTrigger>
              <SelectContent>
                {colorOptions.map(c => (
                  <SelectItem key={c.name} value={c.name}>
                    <div className="flex items-center gap-2">
                      <div 
                        className="h-4 w-4 rounded-full border border-border"
                        style={{ backgroundColor: c.hex }}
                      />
                      {t(c.name as TranslationKey)}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>{t('warmth')}</Label>
              <Select value={warmth} onValueChange={setWarmth}>
                <SelectTrigger data-testid="select-warmth">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">{t('light')}</SelectItem>
                  <SelectItem value="2">{t('medium')}</SelectItem>
                  <SelectItem value="3">{t('warm')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>{t('formality')}</Label>
              <Select value={formality} onValueChange={setFormality}>
                <SelectTrigger data-testid="select-formality">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">{t('casual')}</SelectItem>
                  <SelectItem value="2">{t('universal')}</SelectItem>
                  <SelectItem value="3">{t('formal')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button 
            className="w-full h-12" 
            onClick={handleSubmit}
            disabled={!type || !color || isLoading}
            data-testid="button-add-item"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                {t('saving')}
              </>
            ) : (
              t('addToWardrobe')
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
