import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { termsService } from '../services/terms.service';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { DataTable } from '../components/ui/data-table';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Edit, Trash2, Eye, CheckCircle } from 'lucide-react';
import { formatDate, getStatusColor } from '../lib/utils';
import type { Terms } from '../types';

export const TermsPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedTerms, setSelectedTerms] = useState<Terms | null>(null);

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['terms', page],
    queryFn: () => termsService.getAll({ page, limit: 10 }),
  });

  const createMutation = useMutation({
    mutationFn: termsService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['terms'] });
      setIsCreateOpen(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => termsService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['terms'] });
      setIsEditOpen(false);
      setSelectedTerms(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: termsService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['terms'] });
      setIsDeleteOpen(false);
      setSelectedTerms(null);
    },
  });

  const columns = [
    {
      header: 'Title',
      accessor: 'title' as keyof Terms,
      className: 'font-medium',
    },
    {
      header: 'Version',
      accessor: 'version' as keyof Terms,
    },
    {
      header: 'Status',
      accessor: (terms: Terms) => (
        <Badge className={getStatusColor(terms.isActive ? 'active' : 'inactive')}>
          {terms.isActive ? 'Active' : 'Inactive'}
        </Badge>
      ),
    },
    {
      header: 'Effective Date',
      accessor: (terms: Terms) => formatDate(terms.effectiveDate),
    },
    {
      header: 'Created',
      accessor: (terms: Terms) => formatDate(terms.createdAt),
    },
  ];

  const handleView = (terms: Terms) => {
    setSelectedTerms(terms);
    setIsViewOpen(true);
  };

  const handleEdit = (terms: Terms) => {
    setSelectedTerms(terms);
    setIsEditOpen(true);
  };

  const handleDelete = (terms: Terms) => {
    setSelectedTerms(terms);
    setIsDeleteOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Terms & Conditions</h1>
        <p className="text-muted-foreground">Manage terms and conditions versions</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Terms & Conditions</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={data?.terms || []}
            columns={columns}
            isLoading={isLoading}
            onAdd={() => setIsCreateOpen(true)}
            addButtonText="Add Terms"
            emptyMessage="No terms and conditions found"
            pagination={
              data?.pagination
                ? {
                    page: data.pagination.page,
                    total: data.pagination.total,
                    pages: data.pagination.pages,
                    onPageChange: setPage,
                  }
                : undefined
            }
            actions={(terms: Terms) => (
              <>
                <Button variant="ghost" size="sm" onClick={() => handleView(terms)}>
                  <Eye className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleEdit(terms)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(terms)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </>
            )}
          />
        </CardContent>
      </Card>

      {/* Create Terms Dialog */}
      <TermsFormDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onSubmit={(data) => createMutation.mutate(data)}
        isLoading={createMutation.isPending}
        title="Create New Terms & Conditions"
      />

      {/* Edit Terms Dialog */}
      {selectedTerms && (
        <TermsFormDialog
          open={isEditOpen}
          onOpenChange={setIsEditOpen}
          terms={selectedTerms}
          onSubmit={(data) => updateMutation.mutate({ id: selectedTerms._id, data })}
          isLoading={updateMutation.isPending}
          title="Edit Terms & Conditions"
        />
      )}

      {/* View Terms Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedTerms?.title}
              {selectedTerms?.isActive && (
                <Badge className={getStatusColor('active')}>
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Active
                </Badge>
              )}
            </DialogTitle>
            <DialogDescription>
              Version {selectedTerms?.version} • Effective from{' '}
              {selectedTerms && formatDate(selectedTerms.effectiveDate)}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 px-6">
            <div className="prose max-w-none">
              <pre className="whitespace-pre-wrap font-sans text-sm">
                {selectedTerms?.description}
              </pre>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setIsViewOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Terms & Conditions</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete version {selectedTerms?.version}? This action cannot
              be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => selectedTerms && deleteMutation.mutate(selectedTerms._id)}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Terms Form Dialog Component
interface TermsFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  terms?: Terms;
  onSubmit: (data: any) => void;
  isLoading: boolean;
  title: string;
}

const TermsFormDialog: React.FC<TermsFormDialogProps> = ({
  open,
  onOpenChange,
  terms,
  onSubmit,
  isLoading,
  title,
}) => {
  const [formData, setFormData] = useState({
    title: terms?.title || '',
    description: terms?.description || '',
    version: terms?.version || '',
    isActive: terms?.isActive ?? false,
    effectiveDate: terms?.effectiveDate
      ? new Date(terms.effectiveDate).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0],
  });

  React.useEffect(() => {
    if (terms) {
      setFormData({
        title: terms.title,
        description: terms.description,
        version: terms.version,
        isActive: terms.isActive,
        effectiveDate: new Date(terms.effectiveDate).toISOString().split('T')[0],
      });
    }
  }, [terms]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4 px-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 col-span-2">
                <label className="text-sm font-medium">Title *</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  disabled={isLoading}
                  maxLength={200}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Version *</label>
                <Input
                  value={formData.version}
                  onChange={(e) => setFormData({ ...formData, version: e.target.value })}
                  required
                  disabled={isLoading}
                  placeholder="e.g., 1.0.0"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Effective Date *</label>
                <Input
                  type="date"
                  value={formData.effectiveDate}
                  onChange={(e) => setFormData({ ...formData, effectiveDate: e.target.value })}
                  required
                  disabled={isLoading}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description/Content *</label>
              <textarea
                className="flex min-h-[300px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                disabled={isLoading}
                placeholder="Enter the full terms and conditions text here..."
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="isActive"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                disabled={isLoading}
                className="h-4 w-4"
              />
              <label htmlFor="isActive" className="text-sm font-medium">
                Set as Active (Note: Only one version can be active at a time)
              </label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving...' : terms ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
