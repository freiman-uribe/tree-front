import { defineStore } from "pinia";
import { httpClient } from "../config/Api";
import type { Node, CreateNode, Locale } from "../types/node.type";

export const useNodeStore = defineStore("node", {
  state: () => ({
    nodes: [] as Array<Node>,
    locales: [] as Array<Locale>,
    breadcrumb: [] as Array<Node>,
    currentNode: null as Node | null,
    currentLocale: null as Locale | null,
    error: null as string | null,
    loading: false as boolean,
    successMessage: null as string | null,
  }),
  actions: {
    clearError() {
      this.error = null;
    },
    
    clearSuccess() {
      this.successMessage = null;
    },

    async fetchCreateNode(nodeData: CreateNode) {
      try {
        this.loading = true;
        this.error = null;
        await httpClient.post<Node>("/node", nodeData);
        this.successMessage = "Nodo creado exitosamente";
        await this.fetchNodes();
      } catch (error: any) {
        this.error = error.message || "Error al crear el nodo. Por favor, intenta de nuevo.";
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async fetchNodes() {
      try {
        this.loading = true;
        this.error = null;
        const query = this.currentLocale ? `?locale=${this.currentLocale.locale}` : "";
        const data = await httpClient.get<Array<Node>>(`/nodes${query}`);
        this.nodes = data;
      } catch (error: any) {
        this.error = error.message || "Error al cargar los nodos. Por favor, recarga la página.";
        this.nodes = [];
      } finally {
        this.loading = false;
      }
    },

    async fetchChildNodes(parentId: number, requireLocale = true) {
      try {
        this.loading = true;
        this.error = null;
        const query = `?parent=${parentId}${requireLocale && this.currentLocale ? `&locale=${this.currentLocale.locale}` : ""}`;
        const data = await httpClient.get<Array<Node>>(
          `/nodes${query}`,
        );
        if (!requireLocale) {
            return data;
        }
        this.nodes = data;
      } catch (error: any) {
        this.error = error.message || "Error al cargar los nodos hijos.";
        if (requireLocale) {
          this.nodes = [];
        }
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async fetchDeleteNode(id: number) {
      try {
        this.loading = true;
        this.error = null;
        
        // Verificar si tiene hijos, ignorando errores si no es un nodo padre
        let dataChildren;
        try {
          dataChildren = await this.fetchChildNodes(id, false);
        } catch (childError) {
          // Si falla al obtener hijos (nodo no es padre), continuar con eliminación
          dataChildren = [];
        }
        
        if (dataChildren && dataChildren.length > 0) {
            this.error = "No se puede eliminar un nodo que tiene hijos. Elimina primero los nodos hijos.";
            throw new Error(this.error);
        }
        
        const data = await httpClient.delete<Node>(`/node/${id}`);
        this.successMessage = "Nodo eliminado exitosamente";
        if (data.parent != null) await this.fetchChildNodes(data.parent);
        else await this.fetchNodes();
        return data;
      } catch (error: any) {
        if (!this.error) {
          this.error = error.message || "Error al eliminar el nodo. Por favor, intenta de nuevo.";
        }
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async fetchLocales() {
      try {
        this.loading = true;
        this.error = null;
        const data = await httpClient.get<Array<Locale>>("/locales");
        this.locales = data || [];
        this.currentLocale = data[0] || null;
        if (this.locales.length === 0) {
          this.error = "No hay idiomas disponibles en el sistema.";
        }
      } catch (error: any) {
        this.error = error.message || "Error al cargar los idiomas. Por favor, recarga la página.";
        this.locales = [];
      } finally {
        this.loading = false;
      }
    },

    async setLocale(locale: Locale) {
      try {
        this.currentLocale = locale;
        if (this.currentNode?.id) {
          this.fetchChildNodes(this.currentNode.id);
        } else {
          await this.fetchNodes();
        }
      } catch (error: any) {
        this.error = error.message || "Error al cambiar el idioma.";
      }
    },

    async selectNode(node: Node) {
        try {
            this.error = null;
            const dataChildren = await this.fetchChildNodes(node.id, false);
            if (dataChildren && dataChildren.length > 0) {
                this.currentNode = node;
                this.breadcrumb.push(node);
                await this.fetchChildNodes(node.id);
            } else {
                this.error = "Este nodo no tiene hijos.";
            }
        } catch (error: any) {
            this.error = error.message || "Error al cargar los nodos hijos.";
        }
    },
    
    async resetBreadcrumb() {
      this.breadcrumb = [];
      this.currentNode = null;
      await this.fetchNodes();
    },

    async goBack(index?: number) {
      if (index === undefined || index < 0) {
        this.resetBreadcrumb();
        return;
      }

      const node = this.breadcrumb[index];
      if (!node) {
        this.resetBreadcrumb();
        return;
      }

      this.breadcrumb = this.breadcrumb.slice(0, index + 1);
      this.currentNode = node;
      await this.fetchChildNodes(node.id);
    },
  },
  getters: {
    getNodeById: (state) => {
      return (id: number) => state.nodes.find((node: Node) => node.id === id);
    },
  },
});
