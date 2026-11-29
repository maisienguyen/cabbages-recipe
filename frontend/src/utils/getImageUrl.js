const getImageUrl = (image) => {
  if (!image) return '/placeholder-recipe.jpg';

  if (image.startsWith('http')) {
    return image;
  }

  const isLocal = import.meta.env.DEV;

  const result = isLocal
    ? `http://86.50.253.191/${image.replace(/^\/+/, '')}`
    : `/${image.replace(/^\/+/, '')}`;

  console.log('Original image:', image);
  console.log('Generated image URL:', result);

  return result;
};

export default getImageUrl;
