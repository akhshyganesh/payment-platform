import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { retailerService } from '../services/retailer.service';
import { userService } from '../services/user.service';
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
import { Select } from '../components/ui/select';
import { Edit, Trash2, ToggleLeft, ToggleRight, CheckCircle, Key, Copy, RefreshCw } from 'lucide-react';
import { formatDate, getStatusColor } from '../lib/utils';
import type { Retailer, User } from '../types';

export const RetailersPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [approvalFilter, setApprovalFilter] = useState<string>('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isApproveOpen, setIsApproveOpen] = useState(false);
  const [isApiKeyOpen, setIsApiKeyOpen] = useState(false);
  const [selectedRetailer, setSelectedRetailer] = useState<Retailer | null>(null);
  const [copiedApiKey, setCopiedApiKey] = useState(false);

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['retailers', page, approvalFilter],
    queryFn: () => retailerService.getAll({ page, limit: 10, approvalStatus: approvalFilter || undefined }),
  });

  const { data: usersData } = useQuery({
    queryKey: ['users-for-retailers'],
    queryFn: () => userService.getAll({ role: 'retailer', limit: 100 }),
  });

  const createMutation = useMutation({
    mutationFn: retailerService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retailers'] });
      setIsCreateOpen(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => retailerService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retailers'] });
      setIsEditOpen(false);
      setSelectedRetailer(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: retailerService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retailers'] });
      setIsDeleteOpen(false);
      setSelectedRetailer(null);
    },
  });

  const toggleStatusMutation = useMutation({
    mutationFn: retailerService.toggleStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retailers'] });
    },
  });

  const approveMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => retailerService.approve(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retailers'] });
      setIsApproveOpen(false);
      setSelectedRetailer(null);
    },
  });

  const regenerateApiKeyMutation = useMutation({
    mutationFn: retailerService.regenerateApiKey,
    onSuccess: (updatedRetailer) => {
      queryClient.invalidateQueries({ queryKey: ['retailers'] });
      setSelectedRetailer(updatedRetailer);
    },
  });

  const getApprovalStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const columns = [
    {
      header: 'Retailer Name',
      accessor: 'name' as keyof Retailer,
      className: 'font-medium',
    },
    {
      header: 'Business Name',
      accessor: (retailer: Retailer) => retailer.businessDetails?.businessName || 'N/A',
    },
    {
      header: 'User Email',
      accessor: (retailer: Retailer) =>
        typeof retailer.userId === 'object' ? retailer.userId.email : 'N/A',
    },
    {
      header: 'Approval Status',
      accessor: (retailer: Retailer) => (
        <Badge className={getApprovalStatusColor(retailer.approvalStatus)}>
          {retailer.approvalStatus}
        </Badge>
      ),
    },
    {
      header: 'Commission',
      accessor: (retailer: Retailer) => `${retailer.commissionRate}%`,
    },
    {
      header: 'Status',
      accessor: (retailer: Retailer) => (
        <Badge className={getStatusColor(retailer.status)}>
          {retailer.status}
        </Badge>
      ),
    },
    {
      header: 'Created',
      accessor: (retailer: Retailer) => formatDate(retailer.createdAt),
    },
  ];

  const handleEdit = (retailer: Retailer) => {
    setSelectedRetailer(retailer);
    setIsEditOpen(true);
  };

  const handleDelete = (retailer: Retailer) => {
    setSelectedRetailer(retailer);
    setIsDeleteOpen(true);
  };

  const handleApprove = (retailer: Retailer) => {
    setSelectedRetailer(retailer);
    setIsApproveOpen(true);
  };

  const handleViewApiKey = (retailer: Retailer) => {
    setSelectedRetailer(retailer);
    setIsApiKeyOpen(true);
    setCopiedApiKey(false);
  };

  const handleCopyApiKey = async (apiKey: string) => {
    await navigator.clipboard.writeText(apiKey);
    setCopiedApiKey(true);
    setTimeout(() => setCopiedApiKey(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Retailers Management</h1>
        <p className="text-muted-foreground">Manage retailers and their business details</p>
      </div>

      {/* Approval Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Filter by Approval Status</label>
              <Select
                value={approvalFilter}
                onChange={(e) => setApprovalFilter(e.target.value)}
                className="w-48"
              >
                <option value="">All</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Retailers</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={data?.retailers || []}
            columns={columns}
            isLoading={isLoading}
            searchPlaceholder="Search retailers..."
            onSearch={setSearch}
            onAdd={() => setIsCreateOpen(true)}
            addButtonText="Add Retailer"
            emptyMessage="No retailers found"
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
            actions={(retailer: Retailer) => (
              <>
                {retailer.approvalStatus === 'pending' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleApprove(retailer)}
                    className="text-blue-600 hover:text-blue-700"
                    title="Approve/Reject"
                  >
                    <CheckCircle className="h-4 w-4" />
                  </Button>
                )}
                {retailer.approvalStatus === 'approved' && retailer.apiKey && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleViewApiKey(retailer)}
                    className="text-purple-600 hover:text-purple-700"
                    title="View API Key"
                  >
                    <Key className="h-4 w-4" />
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={() => handleEdit(retailer)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleStatusMutation.mutate(retailer._id)}
                  title="Toggle Status"
                  disabled={retailer.approvalStatus !== 'approved'}
                >
                  {retailer.status === 'active' ? (
                    <ToggleRight className="h-4 w-4 text-green-600" />
                  ) : (
                    <ToggleLeft className="h-4 w-4 text-gray-400" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(retailer)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </>
            )}
          />
        </CardContent>
      </Card>

      {/* Create Retailer Dialog */}
      <RetailerFormDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onSubmit={(data) => createMutation.mutate(data)}
        isLoading={createMutation.isPending}
        title="Create New Retailer"
        availableUsers={usersData?.users || []}
      />

      {/* Edit Retailer Dialog */}
      {selectedRetailer && (
        <RetailerFormDialog
          open={isEditOpen}
          onOpenChange={setIsEditOpen}
          retailer={selectedRetailer}
          onSubmit={(data) => updateMutation.mutate({ id: selectedRetailer._id, data })}
          isLoading={updateMutation.isPending}
          title="Edit Retailer"
        />
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Retailer</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete {selectedRetailer?.name}? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => selectedRetailer && deleteMutation.mutate(selectedRetailer._id)}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Approval Dialog */}
      <ApprovalDialog
        open={isApproveOpen}
        onOpenChange={setIsApproveOpen}
        retailer={selectedRetailer}
        onSubmit={(data) =>
          selectedRetailer && approveMutation.mutate({ id: selectedRetailer._id, data })
        }
        isLoading={approveMutation.isPending}
      />

      {/* API Key Dialog */}
      <Dialog open={isApiKeyOpen} onOpenChange={setIsApiKeyOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>API Key - {selectedRetailer?.name}</DialogTitle>
            <DialogDescription>
              Use this API key to integrate the payment SDK in your application.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between gap-2">
                <code className="text-sm break-all font-mono">
                  {selectedRetailer?.apiKey || 'No API key generated'}
                </code>
                {selectedRetailer?.apiKey && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopyApiKey(selectedRetailer.apiKey!)}
                    title="Copy API Key"
                  >
                    {copiedApiKey ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                )}
              </div>
            </div>
            {selectedRetailer?.apiKey && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-800">
                  <strong>Warning:</strong> Keep this API key secure. If compromised, regenerate it immediately.
                </p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsApiKeyOpen(false)}>
              Close
            </Button>
            {selectedRetailer && (
              <Button
                variant="default"
                onClick={() => {
                  if (window.confirm('Are you sure you want to regenerate the API key? The old key will stop working immediately.')) {
                    regenerateApiKeyMutation.mutate(selectedRetailer._id);
                  }
                }}
                disabled={regenerateApiKeyMutation.isPending}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                {regenerateApiKeyMutation.isPending ? 'Regenerating...' : 'Regenerate Key'}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Approval Dialog Component
interface ApprovalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  retailer: Retailer | null;
  onSubmit: (data: { approvalStatus: 'approved' | 'rejected'; rejectionReason?: string }) => void;
  isLoading: boolean;
}

const ApprovalDialog: React.FC<ApprovalDialogProps> = ({
  open,
  onOpenChange,
  retailer,
  onSubmit,
  isLoading,
}) => {
  const [approvalStatus, setApprovalStatus] = useState<'approved' | 'rejected'>('approved');
  const [rejectionReason, setRejectionReason] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      approvalStatus,
      rejectionReason: approvalStatus === 'rejected' ? rejectionReason : undefined,
    });
    setRejectionReason('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Review Retailer Application</DialogTitle>
            <DialogDescription>
              Review and approve or reject the retailer application for {retailer?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4 px-6">
            {/* Display retailer information */}
            <div className="bg-gray-50 p-4 rounded-lg space-y-2 text-sm">
              <div>
                <span className="font-semibold">Business Name:</span>{' '}
                {retailer?.businessDetails?.businessName}
              </div>
              <div>
                <span className="font-semibold">Business Type:</span>{' '}
                {retailer?.businessDetails?.businessType}
              </div>
              <div>
                <span className="font-semibold">Contact:</span>{' '}
                {retailer?.businessDetails?.contactPerson?.name} (
                {retailer?.businessDetails?.contactPerson?.email})
              </div>
              <div>
                <span className="font-semibold">Location:</span>{' '}
                {retailer?.businessDetails?.address?.city},{' '}
                {retailer?.businessDetails?.address?.country}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Decision *</label>
              <Select
                value={approvalStatus}
                onChange={(e) => setApprovalStatus(e.target.value as 'approved' | 'rejected')}
                disabled={isLoading}
              >
                <option value="approved">Approve</option>
                <option value="rejected">Reject</option>
              </Select>
            </div>

            {approvalStatus === 'rejected' && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Rejection Reason *</label>
                <textarea
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  required
                  disabled={isLoading}
                  placeholder="Please provide a reason for rejection..."
                />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className={approvalStatus === 'rejected' ? 'bg-red-600 hover:bg-red-700' : ''}
            >
              {isLoading ? 'Processing...' : approvalStatus === 'approved' ? 'Approve' : 'Reject'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

// Retailer Form Dialog Component
interface RetailerFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  retailer?: Retailer;
  onSubmit: (data: any) => void;
  isLoading: boolean;
  title: string;
  availableUsers?: User[];
}

const RetailerFormDialog: React.FC<RetailerFormDialogProps> = ({
  open,
  onOpenChange,
  retailer,
  onSubmit,
  isLoading,
  title,
  availableUsers,
}) => {
  const [formData, setFormData] = useState({
    name: retailer?.name || '',
    userId: typeof retailer?.userId === 'object' ? retailer.userId._id : retailer?.userId || '',
    status: retailer?.status || 'active',
    commissionRate: retailer?.commissionRate || 2.5,
    businessName: retailer?.businessDetails?.businessName || '',
    businessType: retailer?.businessDetails?.businessType || '',
    registrationNumber: retailer?.businessDetails?.registrationNumber || '',
    city: retailer?.businessDetails?.address?.city || '',
    country: retailer?.businessDetails?.address?.country || '',
    contactName: retailer?.businessDetails?.contactPerson?.name || '',
    contactEmail: retailer?.businessDetails?.contactPerson?.email || '',
    contactPhone: retailer?.businessDetails?.contactPerson?.phone || '',
  });

  React.useEffect(() => {
    if (retailer) {
      setFormData({
        name: retailer.name,
        userId: typeof retailer.userId === 'object' ? retailer.userId._id : retailer.userId,
        status: retailer.status,
        commissionRate: retailer.commissionRate,
        businessName: retailer.businessDetails?.businessName || '',
        businessType: retailer.businessDetails?.businessType || '',
        registrationNumber: retailer.businessDetails?.registrationNumber || '',
        city: retailer.businessDetails?.address?.city || '',
        country: retailer.businessDetails?.address?.country || '',
        contactName: retailer.businessDetails?.contactPerson?.name || '',
        contactEmail: retailer.businessDetails?.contactPerson?.email || '',
        contactPhone: retailer.businessDetails?.contactPerson?.phone || '',
      });
    }
  }, [retailer]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submitData: any = {
      name: formData.name,
      status: formData.status,
      commissionRate: formData.commissionRate,
      businessDetails: {
        businessName: formData.businessName,
        businessType: formData.businessType,
        registrationNumber: formData.registrationNumber,
        address: {
          city: formData.city,
          country: formData.country,
        },
        contactPerson: {
          name: formData.contactName,
          email: formData.contactEmail,
          phone: formData.contactPhone,
        },
      },
    };
    if (!retailer) {
      submitData.userId = formData.userId;
    }
    onSubmit(submitData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4 px-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Retailer Name *</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  disabled={isLoading}
                />
              </div>
              {!retailer && availableUsers && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">User *</label>
                  <Select
                    value={formData.userId}
                    onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                    required
                    disabled={isLoading}
                  >
                    <option value="">Select User</option>
                    {availableUsers.map((user) => (
                      <option key={user._id} value={user._id}>
                        {user.email} ({user.username})
                      </option>
                    ))}
                  </Select>
                </div>
              )}
              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <Select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  disabled={isLoading}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Commission Rate (%)</label>
                <Input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  value={formData.commissionRate}
                  onChange={(e) =>
                    setFormData({ ...formData, commissionRate: parseFloat(e.target.value) })
                  }
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="border-t pt-4">
              <h3 className="font-semibold mb-3">Business Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Business Name</label>
                  <Input
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Business Type</label>
                  <Input
                    value={formData.businessType}
                    onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Registration Number</label>
                  <Input
                    value={formData.registrationNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, registrationNumber: e.target.value })
                    }
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">City</label>
                  <Input
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Country</label>
                  <Input
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    disabled={isLoading}
                  />
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <h3 className="font-semibold mb-3">Contact Person</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <Input
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    type="email"
                    value={formData.contactEmail}
                    onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone</label>
                  <Input
                    value={formData.contactPhone}
                    onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    disabled={isLoading}
                  />
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving...' : retailer ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
