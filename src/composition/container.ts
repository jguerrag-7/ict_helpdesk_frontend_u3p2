import { ChangePassword } from "@/modules/auth/application/change-password";
import { GetProfile } from "@/modules/auth/application/get-profile";
import { RefreshSession } from "@/modules/auth/application/refresh-session";
import { SignIn } from "@/modules/auth/application/sign-in";
import { SignOut } from "@/modules/auth/application/sign-out";
import { HttpAuthRepository } from "@/modules/auth/infrastructure/http-auth-repository";
import { DeleteCategory } from "@/modules/categories/application/delete-category";
import { GetCategory } from "@/modules/categories/application/get-category";
import { ListCategories } from "@/modules/categories/application/list-categories";
import { SaveCategory } from "@/modules/categories/application/save-category";
import type { CategoryRepository } from "@/modules/categories/domain/category-repository";
import { HttpCategoryRepository } from "@/modules/categories/infrastructure/http-category-repository";
import {
  InMemoryCategoryRepository,
  InMemoryCategoryStore,
} from "@/modules/categories/infrastructure/in-memory-category-repository";
import type { AccessTokenProvider } from "@/modules/shared/application/access-token";
import { HttpClient } from "@/modules/shared/infrastructure/http-client";
import type { CategoriesAdapter } from "@/modules/shared/infrastructure/server-config";
import { DeactivateUserAccount } from "@/modules/users/application/deactivate-user-account";
import { GetUserAccount } from "@/modules/users/application/get-user-account";
import { ListUserAccounts } from "@/modules/users/application/list-user-accounts";
import { SaveUserAccount } from "@/modules/users/application/save-user-account";
import { HttpUserAccountRepository } from "@/modules/users/infrastructure/http-user-account-repository";

/** Configuración necesaria para construir los casos de uso. */
export interface ContainerSettings {
  readonly apiBaseUrl: string;
  readonly requestTimeoutMs: number;
  readonly categoriesAdapter: CategoriesAdapter;
}

/** El contenedor se crea en cada petición; los datos en memoria se comparten en todo el proceso. */
const processScope = globalThis as typeof globalThis & { inMemoryCategories?: InMemoryCategoryStore };

function createCategoryRepository(
  adapter: CategoriesAdapter,
  http: HttpClient,
  accessToken: AccessTokenProvider,
): CategoryRepository {
  if (adapter === "memory") {
    processScope.inMemoryCategories ??= new InMemoryCategoryStore();
    return new InMemoryCategoryRepository(processScope.inMemoryCategories);
  }
  return new HttpCategoryRepository(http, accessToken);
}

/** Une los adaptadores con los casos de uso de cada módulo. */
export function createContainer(settings: ContainerSettings, accessToken: AccessTokenProvider) {
  const http = new HttpClient(settings.apiBaseUrl, settings.requestTimeoutMs);
  const auth = new HttpAuthRepository(http);
  const categories = createCategoryRepository(settings.categoriesAdapter, http, accessToken);
  const users = new HttpUserAccountRepository(http, accessToken);
  return {
    auth: {
      signIn: new SignIn(auth),
      signOut: new SignOut(auth),
      refreshSession: new RefreshSession(auth),
      getProfile: new GetProfile(auth, accessToken),
      changePassword: new ChangePassword(auth, accessToken),
    },
    categories: {
      list: new ListCategories(categories),
      get: new GetCategory(categories),
      save: new SaveCategory(categories),
      remove: new DeleteCategory(categories),
    },
    users: {
      list: new ListUserAccounts(users),
      get: new GetUserAccount(users),
      save: new SaveUserAccount(users),
      deactivate: new DeactivateUserAccount(users),
    },
  };
}

/** Conjunto de casos de uso disponibles para la interfaz. */
export type Container = ReturnType<typeof createContainer>;
