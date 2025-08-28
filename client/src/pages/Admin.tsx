import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Edit, Trash2, Eye, EyeOff, LogOut, Mail, MessageSquare, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { getAuthToken, logout, verifyToken } from "@/lib/auth";
import { insertPortfolioSchema, type Portfolio, type ContactMessage } from "@shared/schema";
import { z } from "zod";

const portfolioFormSchema = insertPortfolioSchema;
type PortfolioFormData = z.infer<typeof portfolioFormSchema>;

export default function Admin() {
  const [location, navigate] = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [editingPortfolio, setEditingPortfolio] = useState<Portfolio | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const checkAuth = async () => {
      const token = getAuthToken();
      if (!token) {
        navigate("/login");
        return;
      }

      const { valid } = await verifyToken();
      if (!valid) {
        logout();
        navigate("/login");
        return;
      }

      setIsAuthenticated(true);
      setIsLoading(false);
    };

    checkAuth();
  }, [navigate]);

  const { data: portfolios, isLoading: portfoliosLoading } = useQuery<Portfolio[]>({
    queryKey: ["/api/admin/portfolio"],
    enabled: isAuthenticated,
    queryFn: async () => {
      const token = getAuthToken();
      const response = await fetch("/api/admin/portfolio", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch portfolios");
      return response.json();
    },
  });

  const { data: messages, isLoading: messagesLoading } = useQuery<ContactMessage[]>({
    queryKey: ["/api/admin/contact"],
    enabled: isAuthenticated,
    queryFn: async () => {
      const token = getAuthToken();
      const response = await fetch("/api/admin/contact", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch messages");
      return response.json();
    },
  });

  const form = useForm<PortfolioFormData>({
    resolver: zodResolver(portfolioFormSchema),
    defaultValues: {
      title: "",
      description: "",
      year: new Date().getFullYear(),
      imageUrl: "",
      technologies: [],
      isPublished: true,
    },
  });

  const createPortfolioMutation = useMutation({
    mutationFn: async (data: PortfolioFormData) => {
      const token = getAuthToken();
      const response = await fetch("/api/admin/portfolio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to create portfolio");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/portfolio"] });
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      toast({
        title: "프로젝트 생성 완료",
        description: "새 프로젝트가 성공적으로 생성되었습니다.",
      });
      setIsDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast({
        title: "생성 실패",
        description: "프로젝트 생성에 실패했습니다.",
        variant: "destructive",
      });
    },
  });

  const updatePortfolioMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<PortfolioFormData> }) => {
      const token = getAuthToken();
      const response = await fetch(`/api/admin/portfolio/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to update portfolio");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/portfolio"] });
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      toast({
        title: "프로젝트 수정 완료",
        description: "프로젝트가 성공적으로 수정되었습니다.",
      });
      setIsDialogOpen(false);
      setEditingPortfolio(null);
      form.reset();
    },
    onError: () => {
      toast({
        title: "수정 실패",
        description: "프로젝트 수정에 실패했습니다.",
        variant: "destructive",
      });
    },
  });

  const deletePortfolioMutation = useMutation({
    mutationFn: async (id: string) => {
      const token = getAuthToken();
      const response = await fetch(`/api/admin/portfolio/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error("Failed to delete portfolio");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/portfolio"] });
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      toast({
        title: "프로젝트 삭제 완료",
        description: "프로젝트가 성공적으로 삭제되었습니다.",
      });
    },
    onError: () => {
      toast({
        title: "삭제 실패",
        description: "프로젝트 삭제에 실패했습니다.",
        variant: "destructive",
      });
    },
  });

  const markMessageAsReadMutation = useMutation({
    mutationFn: async (id: string) => {
      const token = getAuthToken();
      const response = await fetch(`/api/admin/contact/${id}/read`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error("Failed to mark message as read");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contact"] });
      toast({
        title: "읽음 처리 완료",
        description: "메시지가 읽음으로 처리되었습니다.",
      });
    },
  });

  const handleLogout = () => {
    logout();
    navigate("/");
    toast({
      title: "로그아웃 완료",
      description: "성공적으로 로그아웃되었습니다.",
    });
  };

  const openCreateDialog = () => {
    setEditingPortfolio(null);
    form.reset();
    setIsDialogOpen(true);
  };

  const openEditDialog = (portfolio: Portfolio) => {
    setEditingPortfolio(portfolio);
    form.reset({
      title: portfolio.title,
      description: portfolio.description,
      year: portfolio.year,
      imageUrl: portfolio.imageUrl || "",
      technologies: portfolio.technologies || [],
      isPublished: portfolio.isPublished ?? true,
    });
    setIsDialogOpen(true);
  };

  const onSubmit = (data: PortfolioFormData) => {
    if (editingPortfolio) {
      updatePortfolioMutation.mutate({ id: editingPortfolio.id, data });
    } else {
      createPortfolioMutation.mutate(data);
    }
  };

  const handleTechnologiesChange = (value: string) => {
    const technologies = value.split(",").map(tech => tech.trim()).filter(Boolean);
    form.setValue("technologies", technologies);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">인증 확인 중...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="pt-20 min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground" data-testid="admin-title">관리자 패널</h1>
            <p className="text-muted-foreground">포트폴리오 및 메시지 관리</p>
          </div>
          <Button 
            variant="outline" 
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
        </div>

        <Tabs defaultValue="portfolio" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="portfolio" data-testid="tab-portfolio">포트폴리오</TabsTrigger>
            <TabsTrigger value="messages" data-testid="tab-messages">
              메시지
              {messages && messages.filter(m => !m.isRead).length > 0 && (
                <Badge variant="destructive" className="ml-2">
                  {messages.filter(m => !m.isRead).length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold" data-testid="portfolio-section-title">포트폴리오 관리</h2>
              <Button onClick={openCreateDialog} data-testid="button-create-portfolio">
                <Plus className="w-4 h-4 mr-2" />
                새 프로젝트
              </Button>
            </div>

            {portfoliosLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-muted-foreground">포트폴리오를 불러오는 중...</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {portfolios?.map((portfolio) => (
                  <Card key={portfolio.id} className="shadow-lg" data-testid={`portfolio-admin-card-${portfolio.id}`}>
                    {portfolio.imageUrl && (
                      <img
                        src={portfolio.imageUrl}
                        alt={portfolio.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                    )}
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg" data-testid={`portfolio-admin-title-${portfolio.id}`}>
                          {portfolio.title}
                        </CardTitle>
                        <div className="flex items-center space-x-1">
                          <Badge variant={portfolio.isPublished ? "default" : "secondary"}>
                            {portfolio.isPublished ? (
                              <><Eye className="w-3 h-3 mr-1" /> 공개</>
                            ) : (
                              <><EyeOff className="w-3 h-3 mr-1" /> 비공개</>
                            )}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`portfolio-admin-description-${portfolio.id}`}>
                        {portfolio.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" data-testid={`portfolio-admin-year-${portfolio.id}`}>
                          {portfolio.year}
                        </Badge>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openEditDialog(portfolio)}
                            data-testid={`button-edit-${portfolio.id}`}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => deletePortfolioMutation.mutate(portfolio.id)}
                            data-testid={`button-delete-${portfolio.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="messages" className="space-y-6">
            <h2 className="text-2xl font-semibold" data-testid="messages-section-title">문의 메시지</h2>

            {messagesLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-muted-foreground">메시지를 불러오는 중...</p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages?.map((message) => (
                  <Card
                    key={message.id}
                    className={`shadow-sm ${!message.isRead ? 'border-primary/50 bg-primary/5' : ''}`}
                    data-testid={`message-card-${message.id}`}
                  >
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold text-foreground" data-testid={`message-name-${message.id}`}>
                                {message.name}
                              </h3>
                              {!message.isRead && (
                                <Badge variant="destructive">새 메시지</Badge>
                              )}
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span data-testid={`message-email-${message.id}`}>{message.email}</span>
                              {message.company && (
                                <span data-testid={`message-company-${message.id}`}>• {message.company}</span>
                              )}
                              <span data-testid={`message-date-${message.id}`}>
                                {message.createdAt ? new Date(message.createdAt).toLocaleDateString('ko-KR') : ''}
                              </span>
                            </div>
                          </div>
                          {!message.isRead && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => markMessageAsReadMutation.mutate(message.id)}
                              data-testid={`button-mark-read-${message.id}`}
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              읽음 처리
                            </Button>
                          )}
                        </div>
                        
                        <div>
                          <Badge variant="secondary" className="mb-2" data-testid={`message-subject-${message.id}`}>
                            {message.subject === 'consulting' ? '컨설팅 문의' :
                             message.subject === 'partnership' ? '파트너십 제안' :
                             message.subject === 'project' ? '프로젝트 협업' : '기타 문의'}
                          </Badge>
                          <p className="text-foreground leading-relaxed" data-testid={`message-content-${message.id}`}>
                            {message.message}
                          </p>
                        </div>

                        <div className="flex items-center space-x-4">
                          <a
                            href={`mailto:${message.email}`}
                            className="flex items-center space-x-1 text-primary hover:text-primary/80"
                            data-testid={`message-reply-${message.id}`}
                          >
                            <Mail className="w-4 h-4" />
                            <span>답변하기</span>
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {messages?.length === 0 && (
                  <div className="text-center py-12" data-testid="messages-empty">
                    <MessageSquare className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-foreground mb-2">메시지가 없습니다</h3>
                    <p className="text-muted-foreground">아직 받은 문의 메시지가 없습니다.</p>
                  </div>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Portfolio Form Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle data-testid="portfolio-dialog-title">
                {editingPortfolio ? '프로젝트 수정' : '새 프로젝트 생성'}
              </DialogTitle>
              <DialogDescription>
                포트폴리오에 표시될 프로젝트 정보를 입력해주세요.
              </DialogDescription>
            </DialogHeader>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>프로젝트 제목 *</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="프로젝트 제목을 입력하세요" data-testid="input-portfolio-title" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>프로젝트 설명 *</FormLabel>
                      <FormControl>
                        <Textarea 
                          {...field} 
                          rows={4}
                          placeholder="프로젝트에 대한 상세한 설명을 입력하세요"
                          data-testid="textarea-portfolio-description"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="year"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>년도 *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="number" 
                            min={2000}
                            max={new Date().getFullYear() + 1}
                            onChange={(e) => field.onChange(parseInt(e.target.value))}
                            data-testid="input-portfolio-year"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="isPublished"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                        <div className="space-y-0.5">
                          <FormLabel>공개 여부</FormLabel>
                          <div className="text-sm text-muted-foreground">
                            프로젝트를 공개적으로 표시할지 설정
                          </div>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value ?? true}
                            onCheckedChange={field.onChange}
                            data-testid="switch-portfolio-published"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="imageUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>이미지 URL</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          value={field.value || ""}
                          placeholder="프로젝트 이미지 URL을 입력하세요"
                          data-testid="input-portfolio-image"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="technologies"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>기술/태그</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="쉼표로 구분하여 입력 (예: React, Node.js, MongoDB)"
                          value={field.value?.join(", ") || ""}
                          onChange={(e) => handleTechnologiesChange(e.target.value)}
                          data-testid="input-portfolio-technologies"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                    data-testid="button-cancel-portfolio"
                  >
                    취소
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={createPortfolioMutation.isPending || updatePortfolioMutation.isPending}
                    data-testid="button-save-portfolio"
                  >
                    {(createPortfolioMutation.isPending || updatePortfolioMutation.isPending) ? "저장 중..." :
                     editingPortfolio ? "수정" : "생성"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
