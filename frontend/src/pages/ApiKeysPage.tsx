import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { retailerService } from '../services/retailer.service';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '../components/ui/dialog';
import { Copy, RefreshCw, Eye, EyeOff, Key, AlertTriangle, CheckCircle } from 'lucide-react';

export const ApiKeysPage: React.FC = () => {
  const [showApiKey, setShowApiKey] = useState(false);
  const [copiedApiKey, setCopiedApiKey] = useState(false);
  const [isRegenerateOpen, setIsRegenerateOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: retailerData, isLoading } = useQuery({
    queryKey: ['my-retailer'],
    queryFn: () => retailerService.getMyRetailer(),
  });

  const regenerateApiKeyMutation = useMutation({
    mutationFn: () => retailerService.regenerateApiKey(retailerData!._id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-retailer'] });
      setIsRegenerateOpen(false);
      setShowApiKey(true);
    },
  });

  const handleCopyApiKey = async (apiKey: string) => {
    await navigator.clipboard.writeText(apiKey);
    setCopiedApiKey(true);
    setTimeout(() => setCopiedApiKey(false), 2000);
  };

  const maskApiKey = (key: string) => {
    if (!key) return '';
    const visibleStart = key.substring(0, 7);
    const visibleEnd = key.substring(key.length - 4);
    const masked = '•'.repeat(key.length - 11);
    return `${visibleStart}${masked}${visibleEnd}`;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  const retailer = retailerData;

  if (!retailer) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">API Keys</h1>
          <p className="text-muted-foreground">Manage your payment gateway API credentials</p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Retailer Profile Found</h3>
              <p className="text-muted-foreground">
                You don't have a retailer profile yet. Please contact an administrator.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (retailer.approvalStatus !== 'approved') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">API Keys</h1>
          <p className="text-muted-foreground">Manage your payment gateway API credentials</p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Pending Approval</h3>
              <p className="text-muted-foreground mb-4">
                Your retailer account is currently pending approval. Once approved, you'll be able to access your API keys.
              </p>
              <div className="inline-flex items-center px-4 py-2 rounded-md bg-yellow-50 text-yellow-800 text-sm">
                Status: <strong className="ml-2">{retailer.approvalStatus}</strong>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Keys</h1>
        <p className="text-muted-foreground">Manage your payment gateway API credentials</p>
      </div>

      {/* API Key Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5" />
            Your API Key
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* API Key Display */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Live API Key</label>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 font-mono text-sm">
                {retailer.apiKey ? (
                  showApiKey ? retailer.apiKey : maskApiKey(retailer.apiKey)
                ) : (
                  <span className="text-gray-400">No API key generated</span>
                )}
              </div>
              {retailer.apiKey && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowApiKey(!showApiKey)}
                    title={showApiKey ? 'Hide API Key' : 'Show API Key'}
                  >
                    {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopyApiKey(retailer.apiKey!)}
                    title="Copy API Key"
                  >
                    {copiedApiKey ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </>
              )}
            </div>
            {copiedApiKey && (
              <p className="text-sm text-green-600 flex items-center gap-1">
                <CheckCircle className="h-4 w-4" />
                API key copied to clipboard!
              </p>
            )}
          </div>

          {/* Retailer Info */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div>
              <label className="text-sm font-medium text-gray-500">Retailer Name</label>
              <p className="text-sm font-semibold mt-1">{retailer.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Status</label>
              <p className="text-sm font-semibold mt-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Active
                </span>
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Business Name</label>
              <p className="text-sm font-semibold mt-1">
                {retailer.businessDetails?.businessName || 'N/A'}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Commission Rate</label>
              <p className="text-sm font-semibold mt-1">{retailer.commissionRate}%</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => setIsRegenerateOpen(true)}
              disabled={regenerateApiKeyMutation.isPending}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Regenerate API Key
            </Button>
          </div>

          {/* Security Notice */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <h4 className="font-semibold text-yellow-900 mb-1">Security Notice</h4>
                <ul className="space-y-1 text-yellow-800">
                  <li>• Keep your API key secure and never share it publicly</li>
                  <li>• Don't commit your API key to version control</li>
                  <li>• Use environment variables to store your API key</li>
                  <li>• Regenerate immediately if your key is compromised</li>
                  <li>• The old key will stop working when you regenerate</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Integration Help */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">Quick Integration</h4>
            <p className="text-sm text-blue-800 mb-3">
              Use this API key to integrate the CWM Payment SDK in your application:
            </p>
            <pre className="bg-white border border-blue-300 rounded p-3 text-xs overflow-x-auto">
              <code>{`<script src="https://cdn.cwm-payment.com/sdk.js"></script>
<script>
  const payment = new CWMPaymentSDK({
    apiKey: '${retailer.apiKey ? (showApiKey ? retailer.apiKey : 'YOUR_API_KEY_HERE') : 'YOUR_API_KEY_HERE'}',
    apiUrl: '${window.location.origin}/api/v1'
  });
  
  payment.mount('#payment-widget', {
    amount: 99.99,
    currency: 'USD',
    onSuccess: (result) => console.log(result),
    onError: (error) => console.error(error)
  });
</script>`}</code>
            </pre>
          </div>
        </CardContent>
      </Card>

      {/* Regenerate Confirmation Dialog */}
      <Dialog open={isRegenerateOpen} onOpenChange={setIsRegenerateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Regenerate API Key?</DialogTitle>
            <DialogDescription>
              This action will generate a new API key and immediately invalidate your current key.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex gap-3">
                <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0" />
                <div className="text-sm text-red-800">
                  <p className="font-semibold mb-1">Warning:</p>
                  <ul className="space-y-1">
                    <li>• Your old API key will stop working immediately</li>
                    <li>• Any applications using the old key will fail</li>
                    <li>• You'll need to update all integrations with the new key</li>
                  </ul>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Are you sure you want to proceed? This action cannot be undone.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsRegenerateOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => regenerateApiKeyMutation.mutate()}
              disabled={regenerateApiKeyMutation.isPending}
            >
              {regenerateApiKeyMutation.isPending ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Regenerating...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Yes, Regenerate Key
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
