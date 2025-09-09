import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Grid,
  Paper,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Container,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  DragIndicator as DragIcon,
  Title as TitleIcon,
  TextFields as TextIcon,
  Image as ImageIcon,
  List as ListIcon,
  Code as CodeIcon,
  VideoLibrary as VideoIcon,
  Edit as EditIcon,
  FormatQuote as QuoteIcon,
  HorizontalRule as SeparatorIcon,
  SmartButton as ButtonIcon,
  Description as DescriptionIcon,
  FormatListBulleted as BulletListIcon,
  FormatListNumbered as NumberedListIcon,
} from '@mui/icons-material';

const ELEMENT_TYPES = {
  TITLE_H1: 'title-h1',
  TITLE_H2: 'title-h2', 
  TITLE_H3: 'title-h3',
  TITLE_H4: 'title-h4',
  PARAGRAPH: 'paragraph',
  DESCRIPTION: 'description',
  IMAGE: 'image',
  IMAGE_WITH_TEXT: 'image-with-text',
  LIST_BULLETS: 'list-bullets',
  LIST_NUMBERED: 'list-numbered',
  QUOTE: 'quote',
  CODE: 'code',
  VIDEO: 'video',
  SEPARATOR: 'separator',
  BUTTON: 'button'
};

const ELEMENT_ICONS = {
  [ELEMENT_TYPES.TITLE_H1]: TitleIcon,
  [ELEMENT_TYPES.TITLE_H2]: TitleIcon,
  [ELEMENT_TYPES.TITLE_H3]: TitleIcon,
  [ELEMENT_TYPES.TITLE_H4]: TitleIcon,
  [ELEMENT_TYPES.PARAGRAPH]: TextIcon,
  [ELEMENT_TYPES.DESCRIPTION]: DescriptionIcon,
  [ELEMENT_TYPES.IMAGE]: ImageIcon,
  [ELEMENT_TYPES.IMAGE_WITH_TEXT]: ImageIcon,
  [ELEMENT_TYPES.LIST_BULLETS]: BulletListIcon,
  [ELEMENT_TYPES.LIST_NUMBERED]: NumberedListIcon,
  [ELEMENT_TYPES.QUOTE]: QuoteIcon,
  [ELEMENT_TYPES.CODE]: CodeIcon,
  [ELEMENT_TYPES.VIDEO]: VideoIcon,
  [ELEMENT_TYPES.SEPARATOR]: SeparatorIcon,
  [ELEMENT_TYPES.BUTTON]: ButtonIcon,
};

const ELEMENT_LABELS = {
  [ELEMENT_TYPES.TITLE_H1]: 'Titre principal (H1)',
  [ELEMENT_TYPES.TITLE_H2]: 'Grand titre (H2)',
  [ELEMENT_TYPES.TITLE_H3]: 'Titre moyen (H3)',
  [ELEMENT_TYPES.TITLE_H4]: 'Petit titre (H4)',
  [ELEMENT_TYPES.PARAGRAPH]: 'Paragraphe',
  [ELEMENT_TYPES.DESCRIPTION]: 'Description',
  [ELEMENT_TYPES.IMAGE]: 'Image',
  [ELEMENT_TYPES.IMAGE_WITH_TEXT]: 'Image avec texte',
  [ELEMENT_TYPES.LIST_BULLETS]: 'Liste à puces',
  [ELEMENT_TYPES.LIST_NUMBERED]: 'Liste numérotée',
  [ELEMENT_TYPES.QUOTE]: 'Citation',
  [ELEMENT_TYPES.CODE]: 'Code',
  [ELEMENT_TYPES.VIDEO]: 'Vidéo',
  [ELEMENT_TYPES.SEPARATOR]: 'Séparateur',
  [ELEMENT_TYPES.BUTTON]: 'Bouton',
};

function ContentBuilder({ initialContent = [], onContentChange }) {
  const [content, setContent] = useState(initialContent);
  const [showElementPage, setShowElementPage] = useState(false);
  const [editingElement, setEditingElement] = useState(null);
  const [editDialog, setEditDialog] = useState(false);

  const addElement = (type) => {
    const newElement = {
      id: Date.now(),
      type,
      content: getDefaultContent(type),
      style: {}
    };
    const newContent = [...content, newElement];
    setContent(newContent);
    onContentChange && onContentChange(newContent);
    setShowElementPage(false);
  };

  const getDefaultContent = (type) => {
    switch (type) {
      case ELEMENT_TYPES.TITLE_H1:
        return { text: 'Titre principal', level: 'h1' };
      case ELEMENT_TYPES.TITLE_H2:
        return { text: 'Grand titre', level: 'h2' };
      case ELEMENT_TYPES.TITLE_H3:
        return { text: 'Titre moyen', level: 'h3' };
      case ELEMENT_TYPES.TITLE_H4:
        return { text: 'Petit titre', level: 'h4' };
      case ELEMENT_TYPES.PARAGRAPH:
        return { text: 'Votre paragraphe ici...' };
      case ELEMENT_TYPES.DESCRIPTION:
        return { text: 'Description détaillée...' };
      case ELEMENT_TYPES.IMAGE:
        return { src: '', alt: '', caption: '' };
      case ELEMENT_TYPES.IMAGE_WITH_TEXT:
        return { src: '', alt: '', caption: '', text: 'Texte accompagnant l\'image', position: 'right' };
      case ELEMENT_TYPES.LIST_BULLETS:
        return { items: ['Élément 1', 'Élément 2'], ordered: false };
      case ELEMENT_TYPES.LIST_NUMBERED:
        return { items: ['Élément 1', 'Élément 2'], ordered: true };
      case ELEMENT_TYPES.QUOTE:
        return { text: 'Citation inspirante...', author: '' };
      case ELEMENT_TYPES.CODE:
        return { code: '// Votre code ici', language: 'javascript' };
      case ELEMENT_TYPES.VIDEO:
        return { src: '', title: '' };
      case ELEMENT_TYPES.SEPARATOR:
        return { style: 'line' };
      case ELEMENT_TYPES.BUTTON:
        return { text: 'Cliquez ici', url: '', style: 'primary' };
      default:
        return {};
    }
  };

  const updateElement = (id, newContent) => {
    const newContentArray = content.map(element => 
      element.id === id ? { ...element, content: newContent } : element
    );
    setContent(newContentArray);
    onContentChange && onContentChange(newContentArray);
  };

  const deleteElement = (id) => {
    const newContent = content.filter(element => element.id !== id);
    setContent(newContent);
    onContentChange && onContentChange(newContent);
  };

  const moveElement = (fromIndex, toIndex) => {
    const newContent = [...content];
    const [movedElement] = newContent.splice(fromIndex, 1);
    newContent.splice(toIndex, 0, movedElement);
    setContent(newContent);
    onContentChange && onContentChange(newContent);
  };

  const openEditDialog = (element) => {
    setEditingElement(element);
    setEditDialog(true);
  };

  const closeEditDialog = () => {
    setEditDialog(false);
    setEditingElement(null);
  };

  const renderElement = (element, index) => {
    const IconComponent = ELEMENT_ICONS[element.type];
    
    return (
      <Card key={element.id} sx={{ mb: 2, position: 'relative' }}>
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          p: 1, 
          bgcolor: 'grey.50',
          borderBottom: '1px solid',
          borderColor: 'grey.200'
        }}>
          <IconButton size="small">
            <DragIcon />
          </IconButton>
          {IconComponent && <IconComponent sx={{ mr: 1, color: 'primary.main' }} />}
          <Typography variant="caption" sx={{ flexGrow: 1, textTransform: 'capitalize' }}>
            {ELEMENT_LABELS[element.type] || element.type}
          </Typography>
          <IconButton size="small" onClick={() => openEditDialog(element)}>
            <EditIcon />
          </IconButton>
          <IconButton size="small" onClick={() => deleteElement(element.id)} color="error">
            <DeleteIcon />
          </IconButton>
        </Box>
        <CardContent>
          {renderElementContent(element)}
        </CardContent>
      </Card>
    );
  };

  const renderElementContent = (element) => {
    switch (element.type) {
      case ELEMENT_TYPES.TITLE_H1:
      case ELEMENT_TYPES.TITLE_H2:
      case ELEMENT_TYPES.TITLE_H3:
      case ELEMENT_TYPES.TITLE_H4:
        const TitleTag = element.content.level || 'h2';
        return (
          <Typography component={TitleTag} variant={TitleTag}>
            {element.content.text}
          </Typography>
        );
      case ELEMENT_TYPES.PARAGRAPH:
        return (
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
            {element.content.text}
          </Typography>
        );
      case ELEMENT_TYPES.DESCRIPTION:
        return (
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', color: 'text.secondary', fontStyle: 'italic' }}>
            {element.content.text}
          </Typography>
        );
      case ELEMENT_TYPES.QUOTE:
        return (
          <Box sx={{ 
            borderLeft: '4px solid', 
            borderColor: 'primary.main',
            pl: 2, 
            py: 1, 
            bgcolor: 'grey.50',
            fontStyle: 'italic'
          }}>
            <Typography variant="body1">
              "{element.content.text}"
            </Typography>
            {element.content.author && (
              <Typography variant="body2" sx={{ mt: 1, textAlign: 'right', fontWeight: 'bold' }}>
                — {element.content.author}
              </Typography>
            )}
          </Box>
        );
      case ELEMENT_TYPES.IMAGE:
        return (
          <Box>
            {element.content.src ? (
              <Box>
                <img 
                  src={element.content.src} 
                  alt={element.content.alt}
                  style={{ maxWidth: '100%', height: 'auto' }}
                />
                {element.content.caption && (
                  <Typography variant="caption" display="block" sx={{ mt: 1, fontStyle: 'italic' }}>
                    {element.content.caption}
                  </Typography>
                )}
              </Box>
            ) : (
              <Box sx={{ 
                border: '2px dashed grey', 
                p: 4, 
                textAlign: 'center',
                bgcolor: 'grey.50'
              }}>
                <ImageIcon sx={{ fontSize: 48, color: 'grey.400' }} />
                <Typography variant="body2" color="text.secondary">
                  Aucune image sélectionnée
                </Typography>
              </Box>
            )}
          </Box>
        );
      case ELEMENT_TYPES.IMAGE_WITH_TEXT:
        return (
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', flexDirection: element.content.position === 'bottom' ? 'column' : 'row' }}>
            {element.content.src ? (
              <Box sx={{ flex: element.content.position === 'bottom' ? '1 1 auto' : '0 0 50%' }}>
                <img 
                  src={element.content.src} 
                  alt={element.content.alt}
                  style={{ maxWidth: '100%', height: 'auto' }}
                />
              </Box>
            ) : (
              <Box sx={{ 
                border: '2px dashed grey', 
                p: 2, 
                textAlign: 'center',
                bgcolor: 'grey.50',
                flex: '0 0 50%'
              }}>
                <ImageIcon sx={{ fontSize: 32, color: 'grey.400' }} />
              </Box>
            )}
            <Box sx={{ flex: 1 }}>
              <Typography variant="body1">
                {element.content.text}
              </Typography>
            </Box>
          </Box>
        );
      case ELEMENT_TYPES.LIST_BULLETS:
      case ELEMENT_TYPES.LIST_NUMBERED:
        return (
          <Box component={element.content.ordered ? 'ol' : 'ul'} sx={{ pl: 2 }}>
            {element.content.items.map((item, index) => (
              <li key={index}>
                <Typography variant="body1">{item}</Typography>
              </li>
            ))}
          </Box>
        );
      case ELEMENT_TYPES.CODE:
        return (
          <Paper sx={{ p: 2, bgcolor: 'grey.900', color: 'white', fontFamily: 'monospace' }}>
            <Typography variant="body2" component="pre">
              {element.content.code}
            </Typography>
          </Paper>
        );
      case ELEMENT_TYPES.VIDEO:
        return (
          <Box>
            {element.content.src ? (
              <video controls style={{ width: '100%', maxWidth: '100%' }}>
                <source src={element.content.src} />
                Votre navigateur ne supporte pas la lecture vidéo.
              </video>
            ) : (
              <Box sx={{ 
                border: '2px dashed grey', 
                p: 4, 
                textAlign: 'center',
                bgcolor: 'grey.50'
              }}>
                <VideoIcon sx={{ fontSize: 48, color: 'grey.400' }} />
                <Typography variant="body2" color="text.secondary">
                  Aucune vidéo sélectionnée
                </Typography>
              </Box>
            )}
          </Box>
        );
      case ELEMENT_TYPES.SEPARATOR:
        return (
          <Box sx={{ 
            width: '100%', 
            height: element.content.style === 'thick' ? '4px' : '1px', 
            bgcolor: element.content.style === 'dotted' ? 'transparent' : 'grey.300',
            borderTop: element.content.style === 'dotted' ? '2px dotted' : 'none',
            borderColor: 'grey.300',
            my: 2
          }} />
        );
      case ELEMENT_TYPES.BUTTON:
        return (
          <Button 
            variant={element.content.style === 'secondary' ? 'outlined' : 'contained'}
            color={element.content.style === 'danger' ? 'error' : 'primary'}
            href={element.content.url || '#'}
            sx={{ mt: 1 }}
          >
            {element.content.text}
          </Button>
        );
      default:
        return <Typography>Élément non reconnu</Typography>;
    }
  };

  const renderEditDialog = () => {
    if (!editingElement) return null;

    return (
      <Dialog open={editDialog} onClose={closeEditDialog} maxWidth="md" fullWidth>
        <DialogTitle>Modifier {editingElement.type}</DialogTitle>
        <DialogContent>
          <ElementEditor 
            element={editingElement}
            onUpdate={(newContent) => updateElement(editingElement.id, newContent)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={closeEditDialog}>Annuler</Button>
          <Button onClick={closeEditDialog} variant="contained">Sauvegarder</Button>
        </DialogActions>
      </Dialog>
    );
  };

  // Si on affiche la page de sélection d'éléments
  if (showElementPage) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
        <Paper elevation={0} sx={{ p: 3, mb: 0, borderRadius: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
              Choisir un élément à ajouter
            </Typography>
            <Button
              variant="outlined"
              onClick={() => setShowElementPage(false)}
              sx={{ minWidth: 120 }}
            >
              Retour
            </Button>
          </Box>
        </Paper>
        
        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Titres */}
          <Paper elevation={1} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', color: 'primary.main' }}>
              📝 Titres
            </Typography>
            <Grid container spacing={3}>
              {[ELEMENT_TYPES.TITLE_H1, ELEMENT_TYPES.TITLE_H2, ELEMENT_TYPES.TITLE_H3, ELEMENT_TYPES.TITLE_H4].map((type) => {
                const IconComponent = ELEMENT_ICONS[type];
                return (
                  <Grid item xs={12} sm={6} md={3} key={type}>
                    <Card 
                       sx={{ 
                         cursor: 'pointer',
                         border: 'none',
                         background: 'white',
                         width: '100%',
                         height: 120,
                         transition: 'all 0.3s ease',
                         '&:hover': { 
                           bgcolor: 'primary.main', 
                           color: 'white',
                           transform: 'translateY(-4px)',
                           boxShadow: 3
                         }
                       }}
                       onClick={() => {
                         addElement(type);
                         setShowElementPage(false);
                       }}
                     >
                      <CardContent sx={{ textAlign: 'center', py: 3 }}>
                        {IconComponent && <IconComponent sx={{ fontSize: 40, mb: 1 }} />}
                        <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                          {ELEMENT_LABELS[type]}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          </Paper>

          {/* Contenu textuel */}
          <Paper elevation={1} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', color: 'primary.main' }}>
              📄 Contenu textuel
            </Typography>
            <Grid container spacing={3}>
              {[ELEMENT_TYPES.PARAGRAPH, ELEMENT_TYPES.DESCRIPTION, ELEMENT_TYPES.QUOTE].map((type) => {
                const IconComponent = ELEMENT_ICONS[type];
                return (
                  <Grid item xs={12} sm={6} md={4} key={type}>
                     <Card 
                       sx={{ 
                         cursor: 'pointer',
                         border: 'none',
                         background: 'white',
                         width: '100%',
                         height: 120,
                         transition: 'all 0.3s ease',
                         '&:hover': { 
                           bgcolor: 'primary.main', 
                           color: 'white',
                           transform: 'translateY(-4px)',
                           boxShadow: 3
                         }
                       }}
                       onClick={() => {
                         addElement(type);
                         setShowElementPage(false);
                       }}
                     >
                      <CardContent sx={{ textAlign: 'center', py: 3 }}>
                        {IconComponent && <IconComponent sx={{ fontSize: 40, mb: 1 }} />}
                        <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                          {ELEMENT_LABELS[type]}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          </Paper>

          {/* Médias */}
          <Paper elevation={1} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', color: 'primary.main' }}>
              🎬 Médias
            </Typography>
            <Grid container spacing={3}>
              {[ELEMENT_TYPES.IMAGE, ELEMENT_TYPES.IMAGE_WITH_TEXT, ELEMENT_TYPES.VIDEO].map((type) => {
                const IconComponent = ELEMENT_ICONS[type];
                return (
                  <Grid item xs={12} sm={6} md={4} key={type}>
                     <Card 
                       sx={{ 
                         cursor: 'pointer',
                         border: 'none',
                         background: 'white',
                         width: '100%',
                         height: 120,
                         transition: 'all 0.3s ease',
                         '&:hover': { 
                           bgcolor: 'primary.main', 
                           color: 'white',
                           transform: 'translateY(-4px)',
                           boxShadow: 3
                         }
                       }}
                       onClick={() => {
                         addElement(type);
                         setShowElementPage(false);
                       }}
                     >
                      <CardContent sx={{ textAlign: 'center', py: 3 }}>
                        {IconComponent && <IconComponent sx={{ fontSize: 40, mb: 1 }} />}
                        <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                          {ELEMENT_LABELS[type]}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          </Paper>

          {/* Autres éléments */}
          <Paper elevation={1} sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', color: 'primary.main' }}>
              🔧 Autres éléments
            </Typography>
            <Grid container spacing={3}>
              {[ELEMENT_TYPES.LIST_BULLETS, ELEMENT_TYPES.LIST_NUMBERED, ELEMENT_TYPES.CODE, ELEMENT_TYPES.SEPARATOR, ELEMENT_TYPES.BUTTON].map((type) => {
                const IconComponent = ELEMENT_ICONS[type];
                return (
                  <Grid item xs={12} sm={6} md={2.4} key={type}>
                     <Card 
                       sx={{ 
                         cursor: 'pointer',
                         border: 'none',
                         background: 'white',
                         width: '100%',
                         height: 120,
                         transition: 'all 0.3s ease',
                         '&:hover': { 
                           bgcolor: 'primary.main', 
                           color: 'white',
                           transform: 'translateY(-4px)',
                           boxShadow: 3
                         }
                       }}
                       onClick={() => {
                         addElement(type);
                         setShowElementPage(false);
                       }}
                     >
                      <CardContent sx={{ textAlign: 'center', py: 3 }}>
                        {IconComponent && <IconComponent sx={{ fontSize: 40, mb: 1 }} />}
                        <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                          {ELEMENT_LABELS[type]}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          </Paper>
        </Container>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5">Constructeur de contenu</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={() => setShowElementPage(true)}
        >
          Ajouter un élément
        </Button>
      </Box>

      {content.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center', bgcolor: 'grey.50' }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Aucun contenu
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Commencez par ajouter des éléments à votre contenu
          </Typography>
        </Paper>
      ) : (
        content.map((element, index) => renderElement(element, index))
      )}



      {renderEditDialog()}
    </Box>
  );
}

// Composant pour éditer les éléments
function ElementEditor({ element, onUpdate }) {
  const [localContent, setLocalContent] = useState(element.content);

  const handleChange = (field, value) => {
    const newContent = { ...localContent, [field]: value };
    setLocalContent(newContent);
    onUpdate(newContent);
  };

  const handleListItemChange = (index, value) => {
    const newItems = [...localContent.items];
    newItems[index] = value;
    handleChange('items', newItems);
  };

  const addListItem = () => {
    const newItems = [...localContent.items, 'Nouvel élément'];
    handleChange('items', newItems);
  };

  const removeListItem = (index) => {
    const newItems = localContent.items.filter((_, i) => i !== index);
    handleChange('items', newItems);
  };

  switch (element.type) {
    case ELEMENT_TYPES.TITLE_H1:
    case ELEMENT_TYPES.TITLE_H2:
    case ELEMENT_TYPES.TITLE_H3:
    case ELEMENT_TYPES.TITLE_H4:
      return (
        <Box sx={{ mt: 2 }}>
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Texte du titre</label>
          <input
            type="text"
            value={localContent.text}
            onChange={(e) => handleChange('text', e.target.value)}
            placeholder="Texte du titre..."
            style={{
              width: '100%',
              fontSize: 16,
              borderRadius: 8,
              border: '1.5px solid rgb(208, 208, 208)',
              background: '#f9f6ff',
              marginBottom: 16,
              padding: '12px 14px',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              outline: 'none',
            }}
          />
          <FormControl fullWidth>
            <InputLabel>Niveau du titre</InputLabel>
            <Select
              value={localContent.level}
              onChange={(e) => handleChange('level', e.target.value)}
            >
              <MenuItem value="h1">H1 - Titre principal</MenuItem>
              <MenuItem value="h2">H2 - Sous-titre</MenuItem>
              <MenuItem value="h3">H3 - Titre de section</MenuItem>
              <MenuItem value="h4">H4 - Titre de sous-section</MenuItem>
            </Select>
          </FormControl>
        </Box>
      );

    case ELEMENT_TYPES.PARAGRAPH:
    case ELEMENT_TYPES.DESCRIPTION:
      return (
        <Box sx={{ mt: 2 }}>
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Contenu du texte</label>
          <textarea
            rows={6}
            value={localContent.text}
            onChange={(e) => handleChange('text', e.target.value)}
            placeholder="Contenu du texte..."
            style={{
              width: '100%',
              fontSize: 16,
              borderRadius: 8,
              border: '1.5px solid rgb(208, 208, 208)',
              background: '#f9f6ff',
              marginBottom: 0,
              padding: '12px 14px',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              outline: 'none',
              resize: 'vertical',
              fontFamily: 'inherit'
            }}
          />
        </Box>
      );

    case ELEMENT_TYPES.QUOTE:
      return (
        <Box sx={{ mt: 2 }}>
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Texte de la citation</label>
          <textarea
            rows={4}
            value={localContent.text}
            onChange={(e) => handleChange('text', e.target.value)}
            placeholder="Texte de la citation..."
            style={{
              width: '100%',
              fontSize: 16,
              borderRadius: 8,
              border: '1.5px solid rgb(208, 208, 208)',
              background: '#f9f6ff',
              marginBottom: 16,
              padding: '12px 14px',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              outline: 'none',
              resize: 'vertical',
              fontFamily: 'inherit'
            }}
          />
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Auteur (optionnel)</label>
          <input
            type="text"
            value={localContent.author}
            onChange={(e) => handleChange('author', e.target.value)}
            placeholder="Auteur..."
            style={{
              width: '100%',
              fontSize: 16,
              borderRadius: 8,
              border: '1.5px solid rgb(208, 208, 208)',
              background: '#f9f6ff',
              marginBottom: 0,
              padding: '12px 14px',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              outline: 'none',
            }}
          />
        </Box>
      );

    case ELEMENT_TYPES.IMAGE_WITH_TEXT:
      return (
        <Box sx={{ mt: 2 }}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 'medium' }}>
              Image
            </Typography>
            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files[0];
                if (file) {
                  try {
                    // Upload de l'image vers le serveur
                    const formData = new FormData();
                    formData.append('image', file);
                    
                    const response = await fetch('http://localhost:8000/api/upload', {
                      method: 'POST',
                      body: formData
                    });
                    
                    const result = await response.json();
                    if (result.success) {
                      // Utiliser le nom de fichier retourné par le serveur
                      const imageUrl = `http://localhost:8000/uploads/${result.filename}`;
                      handleChange('src', imageUrl);
                    } else {
                      alert('Erreur lors de l\'upload de l\'image: ' + result.message);
                    }
                  } catch (error) {
                    alert('Erreur lors de l\'upload de l\'image: ' + error.message);
                  }
                }
              }}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ccc',
                borderRadius: '4px'
              }}
            />
            {localContent.src && (
              <Box sx={{ mt: 1 }}>
                <img 
                  src={localContent.src} 
                  alt="Aperçu" 
                  style={{ 
                    maxWidth: '150px', 
                    maxHeight: '100px', 
                    objectFit: 'cover',
                    borderRadius: '4px'
                  }} 
                />
              </Box>
            )}
          </Box>
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Texte alternatif</label>
          <input
            type="text"
            value={localContent.alt}
            onChange={(e) => handleChange('alt', e.target.value)}
            placeholder="Texte alternatif..."
            style={{
              width: '100%',
              fontSize: 16,
              borderRadius: 8,
              border: '1.5px solid rgb(208, 208, 208)',
              background: '#f9f6ff',
              marginBottom: 16,
              padding: '12px 14px',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              outline: 'none',
            }}
          />
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Texte accompagnant</label>
          <textarea
            rows={3}
            value={localContent.text}
            onChange={(e) => handleChange('text', e.target.value)}
            placeholder="Texte accompagnant..."
            style={{
              width: '100%',
              fontSize: 16,
              borderRadius: 8,
              border: '1.5px solid rgb(208, 208, 208)',
              background: '#f9f6ff',
              marginBottom: 16,
              padding: '12px 14px',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              outline: 'none',
              resize: 'vertical',
              fontFamily: 'inherit'
            }}
          />
          <FormControl fullWidth>
            <InputLabel>Position du texte</InputLabel>
            <Select
              value={localContent.position}
              onChange={(e) => handleChange('position', e.target.value)}
            >
              <MenuItem value="right">À droite</MenuItem>
              <MenuItem value="left">À gauche</MenuItem>
              <MenuItem value="bottom">En dessous</MenuItem>
            </Select>
          </FormControl>
        </Box>
      );

    case ELEMENT_TYPES.IMAGE:
      return (
        <Box sx={{ mt: 2 }}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 'medium' }}>
              Image
            </Typography>
            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files[0];
                if (file) {
                  try {
                    // Upload de l'image vers le serveur
                    const formData = new FormData();
                    formData.append('image', file);
                    
                    const response = await fetch('http://localhost:8000/api/upload', {
                      method: 'POST',
                      body: formData
                    });
                    
                    const result = await response.json();
                    if (result.success) {
                      // Utiliser le nom de fichier retourné par le serveur
                      const imageUrl = `http://localhost:8000/uploads/${result.filename}`;
                      handleChange('src', imageUrl);
                    } else {
                      alert('Erreur lors de l\'upload de l\'image: ' + result.message);
                    }
                  } catch (error) {
                    alert('Erreur lors de l\'upload de l\'image: ' + error.message);
                  }
                }
              }}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ccc',
                borderRadius: '4px'
              }}
            />
            {localContent.src && (
              <Box sx={{ mt: 1 }}>
                <img 
                  src={localContent.src} 
                  alt="Aperçu" 
                  style={{ 
                    maxWidth: '150px', 
                    maxHeight: '100px', 
                    objectFit: 'cover',
                    borderRadius: '4px'
                  }} 
                />
              </Box>
            )}
          </Box>
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Texte alternatif</label>
          <input
            type="text"
            value={localContent.alt}
            onChange={(e) => handleChange('alt', e.target.value)}
            placeholder="Texte alternatif..."
            style={{
              width: '100%',
              fontSize: 16,
              borderRadius: 8,
              border: '1.5px solid rgb(208, 208, 208)',
              background: '#f9f6ff',
              marginBottom: 16,
              padding: '12px 14px',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              outline: 'none',
            }}
          />
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Légende (optionnel)</label>
          <input
            type="text"
            value={localContent.caption}
            onChange={(e) => handleChange('caption', e.target.value)}
            placeholder="Légende..."
            style={{
              width: '100%',
              fontSize: 16,
              borderRadius: 8,
              border: '1.5px solid rgb(208, 208, 208)',
              background: '#f9f6ff',
              marginBottom: 0,
              padding: '12px 14px',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              outline: 'none',
            }}
          />
        </Box>
      );

    case ELEMENT_TYPES.LIST_BULLETS:
    case ELEMENT_TYPES.LIST_NUMBERED:
      return (
        <Box sx={{ mt: 2 }}>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Type de liste</InputLabel>
            <Select
              value={localContent.ordered ? 'ordered' : 'unordered'}
              onChange={(e) => handleChange('ordered', e.target.value === 'ordered')}
            >
              <MenuItem value="unordered">Liste à puces</MenuItem>
              <MenuItem value="ordered">Liste numérotée</MenuItem>
            </Select>
          </FormControl>
          
          {localContent.items.map((item, index) => (
            <Box key={index} sx={{ display: 'flex', mb: 1 }}>
              <TextField
                fullWidth
                value={item}
                onChange={(e) => handleListItemChange(index, e.target.value)}
                placeholder={`Élément ${index + 1}`}
              />
              <IconButton onClick={() => removeListItem(index)} color="error">
                <DeleteIcon />
              </IconButton>
            </Box>
          ))}
          
          <Button startIcon={<AddIcon />} onClick={addListItem}>
            Ajouter un élément
          </Button>
        </Box>
      );

    case ELEMENT_TYPES.SEPARATOR:
      return (
        <Box sx={{ mt: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Style du séparateur</InputLabel>
            <Select
              value={localContent.style}
              onChange={(e) => handleChange('style', e.target.value)}
            >
              <MenuItem value="line">Ligne simple</MenuItem>
              <MenuItem value="thick">Ligne épaisse</MenuItem>
              <MenuItem value="dotted">Ligne pointillée</MenuItem>
            </Select>
          </FormControl>
        </Box>
      );

    case ELEMENT_TYPES.BUTTON:
      return (
        <Box sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="Texte du bouton"
            value={localContent.text}
            onChange={(e) => handleChange('text', e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="URL de destination"
            value={localContent.url}
            onChange={(e) => handleChange('url', e.target.value)}
            sx={{ mb: 2 }}
          />
          <FormControl fullWidth>
            <InputLabel>Style du bouton</InputLabel>
            <Select
              value={localContent.style}
              onChange={(e) => handleChange('style', e.target.value)}
            >
              <MenuItem value="primary">Principal</MenuItem>
              <MenuItem value="secondary">Secondaire</MenuItem>
              <MenuItem value="danger">Danger</MenuItem>
            </Select>
          </FormControl>
        </Box>
      );

    case ELEMENT_TYPES.CODE:
      return (
        <Box sx={{ mt: 2 }}>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Langage</InputLabel>
            <Select
              value={localContent.language}
              onChange={(e) => handleChange('language', e.target.value)}
            >
              <MenuItem value="javascript">JavaScript</MenuItem>
              <MenuItem value="html">HTML</MenuItem>
              <MenuItem value="css">CSS</MenuItem>
              <MenuItem value="python">Python</MenuItem>
              <MenuItem value="php">PHP</MenuItem>
              <MenuItem value="sql">SQL</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            multiline
            rows={8}
            label="Code"
            value={localContent.code}
            onChange={(e) => handleChange('code', e.target.value)}
            sx={{ fontFamily: 'monospace' }}
          />
        </Box>
      );

    case ELEMENT_TYPES.VIDEO:
      return (
        <Box sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="URL de la vidéo"
            value={localContent.src}
            onChange={(e) => handleChange('src', e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Titre de la vidéo"
            value={localContent.title}
            onChange={(e) => handleChange('title', e.target.value)}
          />
        </Box>
      );

    default:
      return <Typography>Éditeur non disponible pour ce type d'élément</Typography>;
  }
}

export default ContentBuilder;