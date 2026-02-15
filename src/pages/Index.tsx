import { useState } from "react";
import { useUsers } from "@/hooks/useUsers";
import { UserForm } from "@/components/UserForm";
import { UserTable } from "@/components/UserTable";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { useToast } from "@/hooks/use-toast";
import type { User } from "@/types/user";
import type { UserSchemaType } from "@/utils/validationSchema";
import type { UserFormData } from "@/types/user";

const Index = () => {
  const { users, loading, error, createUser, updateUser, deleteUser } = useUsers();
  const { toast } = useToast();
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  const handleSubmit = async (data: UserSchemaType): Promise<boolean> => {
    const formData = data as UserFormData;
    if (editingUser) {
      const success = await updateUser(editingUser.id, formData);
      if (success) {
        toast({ title: "User updated successfully" });
        setEditingUser(null);
      } else {
        toast({ title: "Failed to update user", variant: "destructive" });
      }
      return success;
    } else {
      const success = await createUser(formData);
      if (success) {
        toast({ title: "User created successfully" });
      } else {
        toast({ title: "Failed to create user", variant: "destructive" });
      }
      return success;
    }
  };

  const handleDelete = async () => {
    if (!deletingUser) return;
    const success = await deleteUser(deletingUser.id);
    if (success) {
      toast({ title: "User deleted successfully" });
    } else {
      toast({ title: "Failed to delete user", variant: "destructive" });
    }
    setDeletingUser(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold text-foreground">User Management</h1>

        {error && (
          <div className="mb-4 rounded-lg border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <div className="space-y-8">
          <UserForm
            onSubmit={handleSubmit}
            editingUser={editingUser}
            onCancelEdit={() => setEditingUser(null)}
            loading={loading}
          />

          <UserTable
            users={users}
            loading={loading}
            onEdit={setEditingUser}
            onDelete={setDeletingUser}
          />
        </div>

        <ConfirmDialog
          open={!!deletingUser}
          onOpenChange={(open) => !open && setDeletingUser(null)}
          onConfirm={handleDelete}
        />
      </div>
    </div>
  );
};

export default Index;
