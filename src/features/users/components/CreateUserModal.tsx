import { Modal } from "@/components/ui/Modal";
import { useCreateUser } from "../hooks/useUsers";
import { UserForm } from "./UserForm";

type ModalProps = { onClose: () => void; onCreated: () => void };

export function CreateUserModal({ onClose, onCreated }: ModalProps) {
  const create = useCreateUser();

  return (
    <Modal title="Create user" onClose={onClose} busy={create.isPending}>
      <UserForm
        onCancel={onClose}
        busy={create.isPending}
        onSubmit={(input) => create.mutate(input, { onSuccess: onCreated })}
        error={create.error?.message}
      />
    </Modal>
  );
}
