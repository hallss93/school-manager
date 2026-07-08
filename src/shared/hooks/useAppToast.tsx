import { useCallback } from 'react';
import {
  Toast,
  ToastDescription,
  ToastTitle,
  useToast,
  VStack,
} from '@gluestack-ui/themed';

type ToastVariant = 'success' | 'error' | 'info';

const variantAction: Record<ToastVariant, 'success' | 'error' | 'info'> = {
  success: 'success',
  error: 'error',
  info: 'info',
};

type ShowToastOptions = {
  title: string;
  description?: string;
  variant?: ToastVariant;
};

export function useAppToast() {
  const toast = useToast();

  const showToast = useCallback(
    ({ title, description, variant = 'info' }: ShowToastOptions) => {
      toast.show({
        placement: 'top',
        duration: 3000,
        render: ({ id }) => (
          <Toast
            nativeID={`toast-${id}`}
            action={variantAction[variant]}
            variant="solid"
          >
            <VStack space="xs">
              <ToastTitle>{title}</ToastTitle>
              {description ? (
                <ToastDescription>{description}</ToastDescription>
              ) : null}
            </VStack>
          </Toast>
        ),
      });
    },
    [toast],
  );

  return { showToast };
}
