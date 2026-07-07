import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  Button,
  ButtonSpinner,
  ButtonText,
  Heading,
  Text,
} from '@gluestack-ui/themed';

type ConfirmDialogProps = Readonly<{
  isOpen: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isDestructive?: boolean;
  isLoading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}>;

export function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  isDestructive = false,
  isLoading = false,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  return (
    <AlertDialog isOpen={isOpen} onClose={onClose}>
      <AlertDialogBackdrop />
      <AlertDialogContent>
        <AlertDialogHeader>
          <Heading size="md" color="$textPrimary">
            {title}
          </Heading>
        </AlertDialogHeader>

        {description ? (
          <AlertDialogBody mt="$2">
            <Text size="sm" color="$textSecondary">
              {description}
            </Text>
          </AlertDialogBody>
        ) : null}

        <AlertDialogFooter mt="$4">
          <Button
            variant="outline"
            action="secondary"
            onPress={onClose}
            isDisabled={isLoading}
            mr="$3"
            accessibilityLabel={cancelLabel}
          >
            <ButtonText>{cancelLabel}</ButtonText>
          </Button>

          <Button
            bg={isDestructive ? '$error' : '$primary'}
            onPress={onConfirm}
            isDisabled={isLoading}
            accessibilityLabel={confirmLabel}
          >
            {isLoading ? <ButtonSpinner mr="$2" /> : null}
            <ButtonText>{confirmLabel}</ButtonText>
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
