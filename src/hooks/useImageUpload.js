import { useCallback, useState } from 'react';
import {
  cleanupUnreferencedImages,
  saveImageBlob,
} from '../services/imageStorage';
import { validateImageFile } from '../utils/images';

export function useImageUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const uploadSingleFile = useCallback(async (file) => {
    const validationError = validateImageFile(file);
    if (validationError) {
      setUploadError(validationError);
      throw new Error(validationError);
    }

    setIsUploading(true);
    setUploadError('');
    try {
      const ref = await saveImageBlob(file);
      return ref;
    } catch (err) {
      const message = err?.message || 'Failed to store image.';
      setUploadError(message);
      throw new Error(message, { cause: err });
    } finally {
      setIsUploading(false);
    }
  }, []);

  const uploadMultipleFiles = useCallback(async (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return [];

    setIsUploading(true);
    setUploadError('');
    const refs = [];

    try {
      for (const file of files) {
        const validationError = validateImageFile(file);
        if (validationError) {
          setUploadError(validationError);
          continue;
        }
        const ref = await saveImageBlob(file);
        refs.push(ref);
      }
      return refs;
    } catch (err) {
      const message = err?.message || 'Failed to store one or more images.';
      setUploadError(message);
      return refs;
    } finally {
      setIsUploading(false);
    }
  }, []);

  const removeIfUnused = useCallback(async (refs, remainingTrips) => {
    await cleanupUnreferencedImages(
      Array.isArray(refs) ? refs : [refs],
      remainingTrips
    );
  }, []);

  return {
    isUploading,
    uploadError,
    setUploadError,
    uploadSingleFile,
    uploadMultipleFiles,
    removeIfUnused,
  };
}
