"use client"

import React, { useState, useEffect } from "react"
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { encryptString, uploadToIrys, downloadFromIrys, decryptData } from "@/lib/lit-sdk";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Loader2, Wallet, Lock, Upload, Download, Unlock } from "lucide-react"

const NewStepUI: React.FC = () => {
  const { isConnected } = useAccount();
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingStep, setProcessingStep] = useState<number | null>(null);
  const [inputText, setInputText] = useState<string>("");

  const [encryptedText, setEncryptedText] = useState<string>("");
  const [dataToEncryptHash, setDataToEncryptHash] = useState<string>("");
  const [uploadedUrl, setUploadedUrl] = useState<string>("");
  const [downloadedData, setDownloadedData] = useState<object | null>(null);
  const [decryptedData, setDecryptedData] = useState<string>("");

  useEffect(() => {
    if (isConnected) {
      setActiveStep(2);
    }
  }, [isConnected]);

  const handleEncrypt = async () => {
    setIsProcessing(true);
    setProcessingStep(2);
    try {
      const { ciphertext, dataToEncryptHash } = await encryptString(inputText);
      setEncryptedText(ciphertext);
      setDataToEncryptHash(dataToEncryptHash);
      setActiveStep(3);
    } catch (error) {
      console.error("Error during encryption:", error);
    } finally {
      setIsProcessing(false);
      setProcessingStep(null);
    }
  };

  const handleUpload = async () => {
    setIsProcessing(true);
    setProcessingStep(3);
    try {
      const url = await uploadToIrys(encryptedText, dataToEncryptHash);
      setUploadedUrl(url);
      setActiveStep(4);
    } catch (error) {
      console.error("Error during upload:", error);
    } finally {
      setIsProcessing(false);
      setProcessingStep(null);
    }
  };

  const handleDownload = async () => {
    setIsProcessing(true);
    setProcessingStep(4);
    try {
      const [ciphertext, hash, conditions] = await downloadFromIrys(uploadedUrl.split("/").pop() || "");
      setDownloadedData({ ciphertext, hash, conditions });
      setActiveStep(5);
    } catch (error) {
      console.error("Error during download:", error);
    } finally {
      setIsProcessing(false);
      setProcessingStep(null);
    }
  };

  const handleDecrypt = async () => {
    setIsProcessing(true);
    setProcessingStep(5);
    try {
      const decrypted = await decryptData(encryptedText, dataToEncryptHash);
      setDecryptedData(decrypted);
    } catch (error) {
      console.error("Error during decryption:", error);
    } finally {
      setIsProcessing(false);
      setProcessingStep(null);
    }
  };

  const steps = [
    { number: 1, title: "Connect Wallet", icon: Wallet, description: "Connect your wallet to begin" },
    { number: 2, title: "Encrypt Data", icon: Lock, description: "Encrypt your text using Lit Protocol" },
    { number: 3, title: "Upload to Irys", icon: Upload, description: "Store encrypted data on Irys" },
    { number: 4, title: "Download from Irys", icon: Download, description: "Retrieve data from Irys" },
    { number: 5, title: "Decrypt Data", icon: Unlock, description: "Decrypt and view your data" },
  ]

  const getStepStatus = (stepNumber: number) => {
    if (stepNumber < activeStep) return "completed"
    if (stepNumber === activeStep) return "active"
    return "pending"
  }

  const renderActionButton = (
    buttonText: string,
    onClick: () => void,
    isDisabled: boolean,
    step: number,
    icon: React.ReactNode,
  ) => {
    const isCurrentlyProcessing = isProcessing && processingStep === step

    return (
      <Button onClick={onClick} disabled={isDisabled || isCurrentlyProcessing} className="w-full" size="lg">
        {isCurrentlyProcessing ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            {icon}
            {buttonText}
          </>
        )}
      </Button>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Lit Protocol Encryption Workflow</h1>
        <p className="text-muted-foreground">Secure your data with decentralized encryption and storage</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => {
            const status = getStepStatus(step.number)
            const Icon = step.icon

            return (
              <React.Fragment key={step.number}>
                <div className="flex flex-col items-center space-y-2">
                  <div
                    className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-colors ${
                      status === "completed"
                        ? "bg-primary border-primary text-primary-foreground"
                        : status === "active"
                          ? "border-primary text-primary"
                          : "border-muted-foreground/30 text-muted-foreground"
                    }`}
                  >
                    {status === "completed" ? <CheckCircle className="h-6 w-6" /> : <Icon className="h-6 w-6" />}
                  </div>
                  <Badge
                    variant={status === "active" ? "default" : status === "completed" ? "secondary" : "outline"}
                    className="text-xs"
                  >
                    Step {step.number}
                  </Badge>
                </div>
                {index < steps.length - 1 && <Separator className="flex-1 mx-4" />}
              </React.Fragment>
            )
          })}
        </div>
      </div>

      <div className="space-y-6">
        {/* Step 1: Connect Wallet */}
        <Card className={`transition-all ${activeStep >= 1 ? "ring-2 ring-primary/20" : ""}`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="h-5 w-5" />
              Step 1: Connect Wallet
            </CardTitle>
            <CardDescription>Connect your wallet to authenticate and begin the encryption process</CardDescription>
          </CardHeader>
          <CardContent>
            <ConnectButton />
            {isConnected && (
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
                <p className="text-green-800 text-sm font-medium">✓ Wallet connected successfully!</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Step 2: Encrypt Data */}
        <Card className={`transition-all ${activeStep >= 2 ? "ring-2 ring-primary/20" : ""}`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Step 2: Encrypt Data
            </CardTitle>
            <CardDescription>Enter text to be encrypted using Lit Protocol</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="input-text">Text to encrypt</Label>
              <Input
                id="input-text"
                type="text"
                placeholder="Enter your text here..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={activeStep !== 2 || isProcessing}
              />
            </div>

            {encryptedText ? (
              <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                <p className="text-green-800 text-sm font-medium mb-1">✓ Text encrypted successfully!</p>
                <p className="text-green-700 text-xs font-mono break-all">
                  {encryptedText.slice(0, 20)}...{encryptedText.slice(-20)}
                </p>
              </div>
            ) : (
              renderActionButton(
                "Encrypt Text",
                handleEncrypt,
                activeStep !== 2 || !inputText.trim(),
                2,
                <Lock className="mr-2 h-4 w-4" />,
              )
            )}
          </CardContent>
        </Card>

        {/* Step 3: Upload to Irys */}
        <Card className={`transition-all ${activeStep >= 3 ? "ring-2 ring-primary/20" : ""}`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Step 3: Upload to Irys
            </CardTitle>
            <CardDescription>Store your encrypted data on the Irys network</CardDescription>
          </CardHeader>
          <CardContent>
            {uploadedUrl ? (
              <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                <p className="text-green-800 text-sm font-medium mb-2">✓ Data uploaded successfully!</p>
                <a
                  href={uploadedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline text-sm break-all"
                >
                  {uploadedUrl}
                </a>
              </div>
            ) : (
              renderActionButton(
                "Upload to Irys",
                handleUpload,
                activeStep !== 3,
                3,
                <Upload className="mr-2 h-4 w-4" />,
              )
            )}
          </CardContent>
        </Card>

        {/* Step 4: Download from Irys */}
        <Card className={`transition-all ${activeStep >= 4 ? "ring-2 ring-primary/20" : ""}`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Step 4: Download from Irys
            </CardTitle>
            <CardDescription>Retrieve your encrypted data from Irys</CardDescription>
          </CardHeader>
          <CardContent>
            {downloadedData ? (
              <div className="space-y-2">
                <p className="text-green-800 text-sm font-medium">✓ Data downloaded successfully!</p>
                <pre className="bg-muted p-3 rounded-md text-xs overflow-x-auto max-h-32 overflow-y-auto">
                  {JSON.stringify(downloadedData, null, 2)}
                </pre>
              </div>
            ) : (
              renderActionButton(
                "Download from Irys",
                handleDownload,
                activeStep !== 4,
                4,
                <Download className="mr-2 h-4 w-4" />,
              )
            )}
          </CardContent>
        </Card>

        {/* Step 5: Decrypt Data */}
        <Card className={`transition-all ${activeStep >= 5 ? "ring-2 ring-primary/20" : ""}`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Unlock className="h-5 w-5" />
              Step 5: Decrypt Data
            </CardTitle>
            <CardDescription>Decrypt your data to view the original text</CardDescription>
          </CardHeader>
          <CardContent>
            {decryptedData ? (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
                <p className="text-blue-800 text-sm font-medium mb-2">✓ Data decrypted successfully!</p>
                <p className="text-blue-900 font-medium">{decryptedData}</p>
              </div>
            ) : (
              renderActionButton(
                "Decrypt Data",
                handleDecrypt,
                activeStep !== 5,
                5,
                <Unlock className="mr-2 h-4 w-4" />,
              )
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default NewStepUI
