/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface RegisterRequestDto {
  /**
   * The username of the user
   * @minLength 3
   * @maxLength 32
   */
  username: string;
  /**
   * The email of the user
   * @format email
   */
  email: string;
  /**
   * The password of the user
   * @minLength 8
   * @maxLength 128
   */
  password: string;
}

export interface AccessTokenResponseDto {
  /** The access token */
  accessToken: string;
}

export interface LoginRequestDto {
  /**
   * The email of the user
   * @format email
   */
  email: string;
  /**
   * The password of the user
   * @minLength 8
   * @maxLength 128
   */
  password: string;
}

export interface EmailCheckResponseDto {
  /** Whether the email is available */
  isAvailable: boolean;
}

export interface SendCodeRequestDto {
  /**
   * The email of the user
   * @format email
   */
  email: string;
}

export interface SendCodeResponseDto {
  /** The reset token */
  resetToken: string;
}

export interface VerifyCodeRequestDto {
  /** The code to verify */
  code: string;
  /** The reset token */
  resetToken: string;
}

export interface VerifyCodeResponseDto {
  /** Whether the code is valid */
  isValid: boolean;
}

export interface ResetPasswordRequestDto {
  /**
   * The new password
   * @minLength 8
   * @maxLength 32
   */
  password: string;
  /** The reset token */
  resetToken: string;
  /** The code to verify */
  code: string;
}

export interface FileDeleteRequestDto {
  /**
   * The URL of the file to delete
   * @format uri
   */
  url: string;
}

export interface UserCreateRequestDto {
  /** The username of the user */
  username: string;
  /**
   * The email of the user
   * @format email
   */
  email: string;
  /** The password of the user */
  password: string;
  /** The role of the user */
  role?: "ADMIN" | "USER";
  /** The avatar image file of the user */
  avatarImage?: object;
}

export interface UserResponseDto {
  /** The id of the user */
  id: string;
  /** The username of the user */
  username: string;
  /** The email of the user */
  email: string;
  /** The avatar url of the user */
  avatarUrl: string | null;
  /** The provider of the user */
  provider: string[];
  /** The role of the user */
  role: "ADMIN" | "USER";
  /**
   * The created at timestamp
   * @format date-time
   */
  createdAt: string;
  /**
   * The updated at timestamp
   * @format date-time
   */
  updatedAt: string;
}

export interface UserUpdateRequestDto {
  /** The username of the user */
  username?: string;
  /**
   * The email of the user
   * @format email
   */
  email?: string;
  /** The password of the user */
  password?: string;
  /** The role of the user */
  role?: "ADMIN" | "USER";
  /** The avatar image file of the user */
  avatarImage?: object;
}

export interface BookResponseDto {
  /** The id of the book */
  id: string;
  /** The title of the book */
  title: string;
  /** The pages of the book */
  pages: number;
  /** The author of the book */
  author: string | null;
  /** The description of the book */
  description: string | null;
  /** The ISBN10 of the book */
  ISBN10: string | null;
  /** The ISBN13 of the book */
  ISBN13: string | null;
  /** The cover URL of the book */
  coverUrl: string | null;
  /**
   * The created at of the book
   * @format date-time
   */
  createdAt: string;
  /**
   * The updated at of the book
   * @format date-time
   */
  updatedAt: string;
  /** The created by of the book */
  createdBy: string;
}

export interface BooksResponseDto {
  /** The books of the books */
  books: BookResponseDto[];
  /** The total count of the books */
  totalCount: number;
}

export interface BookCreateRequestDto {
  /** The title of the book */
  title: string;
  /** The author of the book */
  author?: string;
  /** The pages of the book */
  pages: number;
  /** The description of the book */
  description?: string;
  /** The ISBN10 of the book */
  ISBN10?: string;
  /** The ISBN13 of the book */
  ISBN13?: string;
  /** The cover image file of the book */
  coverImage?: object;
}

export interface BookUpdateRequestDto {
  /** The title of the book */
  title?: string;
  /** The author of the book */
  author?: string;
  /** The pages of the book */
  pages?: number;
  /** The description of the book */
  description?: string;
  /** The ISBN10 of the book */
  ISBN10?: string;
  /** The ISBN13 of the book */
  ISBN13?: string;
  /** The cover image file of the book */
  coverImage?: object;
}

export interface UserBookResponseDto {
  /** The id of the user book */
  id: string;
  /** The book id of the user book */
  bookId: string;
  /** The status of the user book */
  status: "IN_PROGRESS" | "COMPLETED";
  /** The current page of the user book */
  currentPage: number;
  /**
   * The start date of the user book
   * @format date-time
   */
  startDate: string | null;
  /**
   * The completed date of the user book
   * @format date-time
   */
  completedDate: string | null;
  /** The total minutes of the user book */
  totalMinutes: number;
  /** The total days of the user book */
  totalDays: number;
  /**
   * The created at of the user book
   * @format date-time
   */
  createdAt: string;
  /**
   * The updated at of the user book
   * @format date-time
   */
  updatedAt: string;
  /** The book of the user book */
  book: BookResponseDto | null;
}

export interface UserBooksResponseDto {
  /** The user books */
  userBooks: UserBookResponseDto[];
  /** The total count of the user books */
  totalCount: number;
}

export interface UserBookCreateRequestDto {
  /** The book id of the user book */
  bookId: string;
}

export interface BookRecordingResponseDto {
  /** The id of the recording */
  id: string;
  /** The user book id of the recording */
  userBookId: string;
  /**
   * The date of the recording
   * @format date-time
   */
  date: string;
  /** The pages of the recording */
  pages: number;
  /** The minutes of the recording */
  minutes: number;
  /** The notes of the recording */
  notes: string | null;
}

export interface BookRecordingsResponseDto {
  /** The book recordings of the book recordings */
  recordings: BookRecordingResponseDto[];
  /** The total count of the recordings */
  totalCount: number;
}

export interface BookRecordingCreateRequestDto {
  /**
   * The date of the recording
   * @format date-time
   */
  date: string;
  /** The pages of the recording */
  pages: number;
  /** The minutes of the recording */
  minutes: number;
  /** The notes of the recording */
  notes?: string;
}

export interface CourseCreateRequestDto {
  /** The name of the course */
  name: string;
  /** The categories of the course maximum 3 categories */
  categories?: string[];
  /** The is public of the course */
  isPublic?: boolean;
  /** The description of the course */
  description?: string;
  /** The source of the course */
  source?: string;
  /**
   * The official website url of the course
   * @format uri
   */
  officialWebsiteUrl?: string;
}

export interface CourseResponseDto {
  /** The id of the course */
  id: string;
  /** The name of the course */
  name: string;
  /** The is public of the course */
  isPublic: boolean;
  /** The categories of the course */
  categories: string[];
  /** The description of the course */
  description: string | null;
  /** The source of the course */
  source: string | null;
  /** The official website url of the course */
  officialWebsiteUrl: string | null;
  /**
   * The created at of the course
   * @format date-time
   */
  createdAt: string;
  /**
   * The updated at of the course
   * @format date-time
   */
  updatedAt: string;
  /** The created by of the course */
  createdById: string;
}

export interface CoursesResponseDto {
  /** The courses */
  courses: CourseResponseDto[];
  /** The total count of the courses */
  totalCount: number;
}

export interface CourseUpdateRequestDto {
  /** The name of the course */
  name?: string;
  /** The categories of the course maximum 3 categories */
  categories?: string[];
  /** The is public of the course */
  isPublic?: boolean;
  /** The description of the course */
  description?: string;
  /** The source of the course */
  source?: string;
  /**
   * The official website url of the course
   * @format uri
   */
  officialWebsiteUrl?: string;
}

export interface UserCourseResponseDto {
  /** The id of the user course */
  id: string;
  /** The course id of the user course */
  courseId: string;
  /** The status of the user course */
  status: "IN_PROGRESS" | "COMPLETED";
  /**
   * The start date of the user course
   * @format date-time
   */
  startDate: string | null;
  /**
   * The completed date of the user course
   * @format date-time
   */
  completedDate: string | null;
  /** The total minutes of the user course */
  totalMinutes: number;
  /** The total days of the user course */
  totalDays: number;
  /**
   * The created at of the user course
   * @format date-time
   */
  createdAt: string;
  /**
   * The updated at of the user course
   * @format date-time
   */
  updatedAt: string;
  /** The course of the user course */
  course: CourseResponseDto | null;
}

export interface UserCoursesResponseDto {
  /** The user courses */
  userCourses: UserCourseResponseDto[];
  /** The total count of the user courses */
  totalCount: number;
}

export interface UserCourseCreateRequestDto {
  /** The course id of the user course */
  courseId: string;
}

export interface DailyRecordsResponseDto {
  /** The daily records */
  dailyRecords: object[];
  /** The total count of distinct days */
  totalDays: number;
  /** The current page number */
  page: number;
  /** The page size (number of days per page) */
  pageSize: number;
}

export interface CourseRecordingCreateRequestDto {
  /**
   * The date of the course recording
   * @format date-time
   */
  date: string;
  /** The minutes of the course recording */
  minutes: number;
  /** The record type of the course recording */
  recordType: string;
  /** The notes of the course recording */
  notes?: string;
}

export interface CourseRecordingResponseDto {
  /** The id of the course recording */
  id: string;
  /** The user course id of the course recording */
  userCourseId: string;
  /**
   * The date of the course recording
   * @format date-time
   */
  date: string;
  /** The minutes of the course recording */
  minutes: number;
  /** The record type of the course recording */
  recordType: string;
  /** The notes of the course recording */
  notes: string | null;
}

export interface PaperResponseDto {
  /** The id of the paper */
  id: string;
  /** The title of the paper */
  title: string;
  /** The authors of the paper */
  authors: string[];
  /** The publication year of the paper */
  year: number;
  /** The abstract of the paper */
  abstract: string | null;
  /** The categories of the paper */
  categories: string[];
  /** The file url of the paper */
  fileUrl: string | null;
  /** Whether the paper is public */
  isPublic: boolean;
  /** The creator id of the paper */
  createdById: string;
  /**
   * The created at of the paper
   * @format date-time
   */
  createdAt: string;
  /**
   * The updated at of the paper
   * @format date-time
   */
  updatedAt: string;
}

export interface PapersResponseDto {
  /** The papers */
  papers: PaperResponseDto[];
  /** The total count of the papers */
  totalCount: number;
}

export interface PaperCategoryResponseDto {
  /** The id of the category */
  id: string;
  /** The name of the category */
  name: string;
  /**
   * The created at of the category
   * @format date-time
   */
  createdAt: string;
  /**
   * The updated at of the category
   * @format date-time
   */
  updatedAt: string;
}

export interface PaperCategoriesResponseDto {
  /** The categories */
  categories: PaperCategoryResponseDto[];
  /** The total count of the categories */
  totalCount: number;
}

export interface UserPaperResponseDto {
  /** The id of the user paper */
  id: string;
  /** The paper id of the user paper */
  paperId: string;
  /** The status of the user paper */
  status: "IN_PROGRESS" | "COMPLETED";
  /** The total minutes spent on the paper */
  totalMinutes: number;
  /**
   * The completed date of the user paper
   * @format date-time
   */
  completedDate: string | null;
  /**
   * The created at of the user paper
   * @format date-time
   */
  createdAt: string;
  /**
   * The updated at of the user paper
   * @format date-time
   */
  updatedAt: string;
  /** The nested paper when expand=true */
  paper: PaperResponseDto | null;
}

export interface UserPapersResponseDto {
  /** The user papers */
  userPapers: UserPaperResponseDto[];
  /** The total count of the user papers */
  totalCount: number;
}

export interface UserPaperCreateRequestDto {
  /** The paper id of the user paper */
  paperId: string;
}

export interface AddMinutesRequestDto {
  /**
   * The minutes to add to the aggregated recording
   * @min 0
   */
  minutes: number;
}

export interface ReadingRecordingRequestDto {
  /**
   * The start date of the reading recording
   * @format date-time
   */
  startDate?: string;
  /**
   * The end date of the reading recording
   * @format date-time
   */
  endDate?: string;
}

export interface ReadingRecordingResponseDto {
  /** The total minutes of the reading recording */
  totalMinutes: number;
  /** The total pages of the reading recording */
  totalPages: number;
  /** The total recordings of the reading recording */
  totalRecordings: number;
}

export interface ReadingRecordingDetailRequestDto {
  /**
   * The start date of the reading recording detail
   * @format date-time
   */
  startDate?: string;
  /**
   * The end date of the reading recording detail
   * @format date-time
   */
  endDate?: string;
  /** The limit to query */
  limit?: number;
  /** The page to query */
  page?: number;
  /** The sort to query */
  sort?: string;
  /** The order to query */
  order?: "asc" | "desc";
}

export interface ReadingRecordingDetailResponseDto {
  /** The recordings of the reading recording detail */
  recordings: BookRecordingResponseDto[];
  /** The total count of the recordings */
  totalCount: number;
}

export interface CourseRecordingDetailResponseDto {
  /** The total minutes of all course recordings */
  totalMinutes: number;
  /** The minutes grouped by record type (e.g., { LECTURE: 874, LAB: 1100 }) */
  minutesByType: object;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Progress Tracker API
 * @version v1
 * @license MIT (https://opensource.org/licenses/MIT)
 * @contact
 *
 * API for Progress Tracker. Track reading, courses, and papers with auth and analytics.
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerRegister
     * @summary Register a new user
     * @request POST:/api/v1/auth/register
     */
    authControllerRegister: (
      data: RegisterRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<AccessTokenResponseDto, any>({
        path: `/api/v1/auth/register`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerLogin
     * @summary Login a user
     * @request POST:/api/v1/auth/login
     */
    authControllerLogin: (data: LoginRequestDto, params: RequestParams = {}) =>
      this.request<AccessTokenResponseDto, any>({
        path: `/api/v1/auth/login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerLogout
     * @summary Logout a user
     * @request POST:/api/v1/auth/logout
     */
    authControllerLogout: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/auth/logout`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerEmailCheck
     * @summary Check if an email is already in use
     * @request GET:/api/v1/auth/email-check/{email}
     */
    authControllerEmailCheck: (email: string, params: RequestParams = {}) =>
      this.request<EmailCheckResponseDto, any>({
        path: `/api/v1/auth/email-check/${email}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerGithub
     * @summary Github login entry point
     * @request GET:/api/v1/auth/login/github
     */
    authControllerGithub: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/auth/login/github`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerGoogle
     * @summary Google login entry point
     * @request GET:/api/v1/auth/login/google
     */
    authControllerGoogle: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/auth/login/google`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerGithubCallback
     * @summary Github callback with access token
     * @request GET:/api/v1/auth/login/github/callback
     */
    authControllerGithubCallback: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/auth/login/github/callback`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerGoogleCallback
     * @summary Google callback with access token
     * @request GET:/api/v1/auth/login/google/callback
     */
    authControllerGoogleCallback: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/auth/login/google/callback`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerSendCode
     * @summary Send a verify code to a user's email
     * @request POST:/api/v1/auth/verify-code/send
     */
    authControllerSendCode: (
      data: SendCodeRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<SendCodeResponseDto, any>({
        path: `/api/v1/auth/verify-code/send`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerVerifyCode
     * @summary Verify a code
     * @request POST:/api/v1/auth/verify-code/verify
     */
    authControllerVerifyCode: (
      data: VerifyCodeRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<VerifyCodeResponseDto, any>({
        path: `/api/v1/auth/verify-code/verify`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerResetPassword
     * @summary Reset a user's password
     * @request POST:/api/v1/auth/reset-password
     */
    authControllerResetPassword: (
      data: ResetPasswordRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/auth/reset-password`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Cloud
     * @name CloudControllerUpload
     * @summary Upload a file to the cloud
     * @request POST:/api/v1/cloud/upload
     */
    cloudControllerUpload: (
      data: {
        /** @format binary */
        file: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/cloud/upload`,
        method: "POST",
        body: data,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Cloud
     * @name CloudControllerUploadImage
     * @summary Upload an image to the cloud
     * @request POST:/api/v1/cloud/upload/image
     */
    cloudControllerUploadImage: (
      data: {
        /** @format binary */
        image: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/cloud/upload/image`,
        method: "POST",
        body: data,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Cloud
     * @name CloudControllerUploadAvatar
     * @summary Upload an avatar to the cloud
     * @request POST:/api/v1/cloud/upload/avatar
     */
    cloudControllerUploadAvatar: (
      data: {
        /** @format binary */
        avatar: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/cloud/upload/avatar`,
        method: "POST",
        body: data,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Cloud
     * @name CloudControllerDelete
     * @summary Delete a file from the cloud
     * @request DELETE:/api/v1/cloud/delete
     */
    cloudControllerDelete: (
      data: FileDeleteRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/cloud/delete`,
        method: "DELETE",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags User
     * @name UserControllerFindAll
     * @summary Find all users
     * @request GET:/api/v1/users
     */
    userControllerFindAll: (
      query?: {
        /** The field to query */
        field?: string;
        /** The value to query */
        value?: string;
        /** The sort to query */
        sort?: string;
        /** The order to query */
        order?: "asc" | "desc";
        /**
         * The limit to query
         * @min 1
         */
        limit?: number;
        /**
         * The page to query
         * @min 1
         */
        page?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/users`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * No description
     *
     * @tags User
     * @name UserControllerCreate
     * @summary Create a user
     * @request POST:/api/v1/users
     */
    userControllerCreate: (
      data: UserCreateRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<UserResponseDto, any>({
        path: `/api/v1/users`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags User
     * @name UserControllerGetCurrentUser
     * @summary Get the current user
     * @request GET:/api/v1/users/me
     */
    userControllerGetCurrentUser: (params: RequestParams = {}) =>
      this.request<UserResponseDto, any>({
        path: `/api/v1/users/me`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags User
     * @name UserControllerUpdateCurrentUser
     * @summary Update the current user
     * @request PUT:/api/v1/users/me
     */
    userControllerUpdateCurrentUser: (
      data: UserUpdateRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<UserResponseDto, any>({
        path: `/api/v1/users/me`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags User
     * @name UserControllerDeleteCurrentUser
     * @summary Delete the current user
     * @request DELETE:/api/v1/users/me
     */
    userControllerDeleteCurrentUser: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/users/me`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @tags User
     * @name UserControllerFindById
     * @summary Find a user by id
     * @request GET:/api/v1/users/{id}
     */
    userControllerFindById: (id: string, params: RequestParams = {}) =>
      this.request<UserResponseDto, any>({
        path: `/api/v1/users/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags User
     * @name UserControllerDelete
     * @summary Delete a user
     * @request DELETE:/api/v1/users/{id}
     */
    userControllerDelete: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/users/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @tags User
     * @name UserControllerUpdate
     * @summary Update a user
     * @request PUT:/api/v1/users/{id}
     */
    userControllerUpdate: (
      id: string,
      data: UserUpdateRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<UserResponseDto, any>({
        path: `/api/v1/users/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Book
     * @name BookControllerFindAll
     * @summary Find all books
     * @request GET:/api/v1/books
     */
    bookControllerFindAll: (
      query?: {
        /** The field to query default is: title|author|ISBN10|ISBN13 */
        field?: string;
        /** The value to query */
        value?: string;
        /** The sort to query */
        sort?: string;
        /** The order to query */
        order?: "asc" | "desc";
        /** The limit to query */
        limit?: number;
        /** The page to query */
        page?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<BooksResponseDto, void>({
        path: `/api/v1/books`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Book
     * @name BookControllerCreate
     * @summary Create a book
     * @request POST:/api/v1/books
     */
    bookControllerCreate: (
      data: BookCreateRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<BookResponseDto, any>({
        path: `/api/v1/books`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Book
     * @name BookControllerFindRandom
     * @summary Find random books
     * @request GET:/api/v1/books/random
     */
    bookControllerFindRandom: (
      query: {
        /** The count of the books to find */
        count: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<BooksResponseDto, void>({
        path: `/api/v1/books/random`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Book
     * @name BookControllerFindById
     * @summary Find book by id
     * @request GET:/api/v1/books/{id}
     */
    bookControllerFindById: (id: string, params: RequestParams = {}) =>
      this.request<BookResponseDto, any>({
        path: `/api/v1/books/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Book
     * @name BookControllerUpdate
     * @summary Update a book
     * @request PUT:/api/v1/books/{id}
     */
    bookControllerUpdate: (
      id: string,
      data: BookUpdateRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<BookResponseDto, any>({
        path: `/api/v1/books/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Book
     * @name BookControllerDelete
     * @summary Delete a book
     * @request DELETE:/api/v1/books/{id}
     */
    bookControllerDelete: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/books/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserBook
     * @name UserBookControllerFindAll
     * @summary Find all user books
     * @request GET:/api/v1/user-book
     */
    userBookControllerFindAll: (
      query: {
        /** The field to query */
        field?: string;
        /** The value to query */
        value?: string;
        /** The sort to query */
        sort?: "createdAt" | "updatedAt" | "completedDate" | "startDate";
        /** The order to query */
        order?: "asc" | "desc";
        /** The limit to query */
        limit?: number;
        /** The page to query */
        page?: number;
        /**
         * The expand to query
         * @default false
         */
        expand: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserBooksResponseDto, void>({
        path: `/api/v1/user-book`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserBook
     * @name UserBookControllerCreate
     * @summary Create a user book
     * @request POST:/api/v1/user-book
     */
    userBookControllerCreate: (
      data: UserBookCreateRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<UserBookResponseDto, any>({
        path: `/api/v1/user-book`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserBook
     * @name UserBookControllerFindById
     * @summary Find a user book by id
     * @request GET:/api/v1/user-book/{id}
     */
    userBookControllerFindById: (
      id: string,
      query: {
        /**
         * The expand to query
         * @default false
         */
        expand: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserBookResponseDto, any>({
        path: `/api/v1/user-book/${id}`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserBook
     * @name UserBookControllerDelete
     * @summary Delete a user book
     * @request DELETE:/api/v1/user-book/{id}
     */
    userBookControllerDelete: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/user-book/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserBook
     * @name UserBookControllerSetAsComplete
     * @summary Set a user book as complete
     * @request PATCH:/api/v1/user-book/{id}/complete
     */
    userBookControllerSetAsComplete: (id: string, params: RequestParams = {}) =>
      this.request<UserBookResponseDto, any>({
        path: `/api/v1/user-book/${id}/complete`,
        method: "PATCH",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserBook
     * @name UserBookControllerUnsetAsComplete
     * @summary Unset a user book as complete
     * @request PATCH:/api/v1/user-book/{id}/uncomplete
     */
    userBookControllerUnsetAsComplete: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<UserBookResponseDto, any>({
        path: `/api/v1/user-book/${id}/uncomplete`,
        method: "PATCH",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserBook
     * @name UserBookControllerFindRecordings
     * @summary Find all recordings
     * @request GET:/api/v1/user-book/{id}/recordings
     */
    userBookControllerFindRecordings: (
      id: string,
      query?: {
        /** The limit to query */
        limit?: number;
        /** The page to query */
        page?: number;
        /** The sort to query */
        sort?: string;
        /** The order to query */
        order?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<BookRecordingsResponseDto, void>({
        path: `/api/v1/user-book/${id}/recordings`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserBook
     * @name UserBookControllerCreateRecording
     * @summary Create a recording
     * @request POST:/api/v1/user-book/{id}/recordings
     */
    userBookControllerCreateRecording: (
      id: string,
      data: BookRecordingCreateRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<BookRecordingResponseDto, any>({
        path: `/api/v1/user-book/${id}/recordings`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserBook
     * @name UserBookControllerDeleteRecordings
     * @summary Delete recordings
     * @request DELETE:/api/v1/user-book/{id}/recordings
     */
    userBookControllerDeleteRecordings: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/user-book/${id}/recordings`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Course
     * @name CourseControllerCreate
     * @summary Create a course
     * @request POST:/api/v1/courses
     */
    courseControllerCreate: (
      data: CourseCreateRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<CourseResponseDto, any>({
        path: `/api/v1/courses`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Course
     * @name CourseControllerFindAll
     * @summary Find all courses
     * @request GET:/api/v1/courses
     */
    courseControllerFindAll: (
      query?: {
        /** The field to query default: name|categories */
        field?: string;
        /** The value to query */
        value?: string;
        /** The sort to query */
        sort?: string;
        /** The order to query */
        order?: "asc" | "desc";
        /** The limit to query */
        limit?: number;
        /** The page to query */
        page?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<CoursesResponseDto, any>({
        path: `/api/v1/courses`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Course
     * @name CourseControllerMyCourses
     * @summary Find my courses
     * @request GET:/api/v1/courses/my-courses
     */
    courseControllerMyCourses: (
      query?: {
        /** The field to query default: name|categories */
        field?: string;
        /** The value to query */
        value?: string;
        /** The sort to query */
        sort?: string;
        /** The order to query */
        order?: "asc" | "desc";
        /** The limit to query */
        limit?: number;
        /** The page to query */
        page?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<CoursesResponseDto, any>({
        path: `/api/v1/courses/my-courses`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Course
     * @name CourseControllerFindById
     * @summary Find a course by id
     * @request GET:/api/v1/courses/{id}
     */
    courseControllerFindById: (id: string, params: RequestParams = {}) =>
      this.request<CourseResponseDto, any>({
        path: `/api/v1/courses/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Course
     * @name CourseControllerDelete
     * @summary Delete a course by id
     * @request DELETE:/api/v1/courses/{id}
     */
    courseControllerDelete: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/courses/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Course
     * @name CourseControllerUpdate
     * @summary Update a course by id
     * @request PUT:/api/v1/courses/{id}
     */
    courseControllerUpdate: (
      id: string,
      data: CourseUpdateRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<CourseResponseDto, any>({
        path: `/api/v1/courses/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserCourse
     * @name UserCourseControllerFindAll
     * @summary Find all user courses
     * @request GET:/api/v1/user-course
     */
    userCourseControllerFindAll: (
      query: {
        /** The field to query */
        field?: string;
        /** The value to query */
        value?: string;
        /** The sort to query */
        sort?: "createdAt" | "updatedAt" | "completedDate" | "startDate";
        /** The order to query */
        order?: "asc" | "desc";
        /** The limit to query */
        limit?: number;
        /** The page to query */
        page?: number;
        /**
         * The expand to query
         * @default false
         */
        expand: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserCoursesResponseDto, void>({
        path: `/api/v1/user-course`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserCourse
     * @name UserCourseControllerCreate
     * @summary Create a user course
     * @request POST:/api/v1/user-course
     */
    userCourseControllerCreate: (
      data: UserCourseCreateRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<UserCourseResponseDto, void>({
        path: `/api/v1/user-course`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserCourse
     * @name UserCourseControllerFindById
     * @summary Find a user course by id
     * @request GET:/api/v1/user-course/{id}
     */
    userCourseControllerFindById: (
      id: string,
      query: {
        /**
         * The expand to query
         * @default false
         */
        expand: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserCourseResponseDto, void>({
        path: `/api/v1/user-course/${id}`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserCourse
     * @name UserCourseControllerDelete
     * @summary Delete a user course
     * @request DELETE:/api/v1/user-course/{id}
     */
    userCourseControllerDelete: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/user-course/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserCourse
     * @name UserCourseControllerMarkComplete
     * @summary Mark a user course as complete
     * @request POST:/api/v1/user-course/{id}/mark-complete
     */
    userCourseControllerMarkComplete: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/user-course/${id}/mark-complete`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserCourse
     * @name UserCourseControllerDeleteRecordings
     * @summary Delete course recordings
     * @request DELETE:/api/v1/user-course/{id}/recordings
     */
    userCourseControllerDeleteRecordings: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/user-course/${id}/recordings`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserCourse
     * @name UserCourseControllerFindRecordings
     * @summary Find all course recordings
     * @request GET:/api/v1/user-course/{id}/recordings
     */
    userCourseControllerFindRecordings: (
      id: string,
      query?: {
        /** The limit to query */
        limit?: number;
        /** The page to query */
        page?: number;
        /** The sort to query */
        sort?: string;
        /** The order to query */
        order?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<DailyRecordsResponseDto, void>({
        path: `/api/v1/user-course/${id}/recordings`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserCourse
     * @name UserCourseControllerCreateRecording
     * @summary Create a course recording
     * @request POST:/api/v1/user-course/{id}/recordings
     */
    userCourseControllerCreateRecording: (
      id: string,
      data: CourseRecordingCreateRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<CourseRecordingResponseDto, void>({
        path: `/api/v1/user-course/${id}/recordings`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Paper
     * @name PaperControllerCreate
     * @summary Create a paper with a required PDF uploaded to S3
     * @request POST:/api/v1/papers
     */
    paperControllerCreate: (
      data: {
        title: string;
        authors: string[];
        year: number;
        abstract?: string;
        categories?: string[];
        isPublic?: boolean;
        /**
         * Raw PDF file uploaded to AWS S3
         * @format binary
         */
        paperFile: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<PaperResponseDto, void>({
        path: `/api/v1/papers`,
        method: "POST",
        body: data,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Paper
     * @name PaperControllerFindAll
     * @summary Find all public papers
     * @request GET:/api/v1/papers
     */
    paperControllerFindAll: (
      query?: {
        /** The field to query (title|authors|category|year|isPublic) */
        field?: string;
        /** The value to query */
        value?: string;
        /** The sort to query */
        sort?: string;
        /** The order to query */
        order?: "asc" | "desc";
        /** The limit to query */
        limit?: number;
        /** The page to query */
        page?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<PapersResponseDto, void>({
        path: `/api/v1/papers`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Paper
     * @name PaperControllerMyPapers
     * @summary Find my papers
     * @request GET:/api/v1/papers/my-papers
     */
    paperControllerMyPapers: (
      query?: {
        /** The field to query (title|authors|category|year|isPublic) */
        field?: string;
        /** The value to query */
        value?: string;
        /** The sort to query */
        sort?: string;
        /** The order to query */
        order?: "asc" | "desc";
        /** The limit to query */
        limit?: number;
        /** The page to query */
        page?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<PapersResponseDto, void>({
        path: `/api/v1/papers/my-papers`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Paper
     * @name PaperControllerFindCategories
     * @summary Find all paper categories
     * @request GET:/api/v1/papers/categories
     */
    paperControllerFindCategories: (params: RequestParams = {}) =>
      this.request<PaperCategoriesResponseDto, void>({
        path: `/api/v1/papers/categories`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Paper
     * @name PaperControllerFindById
     * @summary Find a paper by id
     * @request GET:/api/v1/papers/{id}
     */
    paperControllerFindById: (id: string, params: RequestParams = {}) =>
      this.request<PaperResponseDto, void>({
        path: `/api/v1/papers/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Paper
     * @name PaperControllerUpdate
     * @summary Update a paper and optionally replace the PDF in S3
     * @request PUT:/api/v1/papers/{id}
     */
    paperControllerUpdate: (
      id: string,
      data: {
        title?: string;
        authors?: string[];
        year?: number;
        abstract?: string;
        categories?: string[];
        isPublic?: boolean;
        /**
         * Optional replacement PDF uploaded to AWS S3
         * @format binary
         */
        paperFile?: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<PaperResponseDto, void>({
        path: `/api/v1/papers/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Paper
     * @name PaperControllerDelete
     * @summary Delete a paper by id
     * @request DELETE:/api/v1/papers/{id}
     */
    paperControllerDelete: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/papers/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserPaper
     * @name UserPaperControllerFindAll
     * @summary Find all user papers
     * @request GET:/api/v1/user-paper
     */
    userPaperControllerFindAll: (
      query: {
        /** The field to query */
        field?: string;
        /** The value to query */
        value?: string;
        /** The sort to query */
        sort?: "createdAt" | "updatedAt" | "completedDate" | "totalMinutes";
        /** The order to query */
        order?: "asc" | "desc";
        /** The limit to query */
        limit?: number;
        /** The page to query */
        page?: number;
        /**
         * Whether to expand nested paper
         * @default false
         */
        expand: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserPapersResponseDto, void>({
        path: `/api/v1/user-paper`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserPaper
     * @name UserPaperControllerCreate
     * @summary Create a user paper
     * @request POST:/api/v1/user-paper
     */
    userPaperControllerCreate: (
      data: UserPaperCreateRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<UserPaperResponseDto, void>({
        path: `/api/v1/user-paper`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserPaper
     * @name UserPaperControllerFindById
     * @summary Find a user paper by id
     * @request GET:/api/v1/user-paper/{id}
     */
    userPaperControllerFindById: (
      id: string,
      query: {
        /**
         * Whether to expand nested paper
         * @default false
         */
        expand: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserPaperResponseDto, void>({
        path: `/api/v1/user-paper/${id}`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserPaper
     * @name UserPaperControllerDelete
     * @summary Delete a user paper
     * @request DELETE:/api/v1/user-paper/{id}
     */
    userPaperControllerDelete: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/user-paper/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserPaper
     * @name UserPaperControllerMarkComplete
     * @summary Mark a user paper as complete
     * @request PATCH:/api/v1/user-paper/{id}/complete
     */
    userPaperControllerMarkComplete: (id: string, params: RequestParams = {}) =>
      this.request<UserPaperResponseDto, void>({
        path: `/api/v1/user-paper/${id}/complete`,
        method: "PATCH",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserPaper
     * @name UserPaperControllerUnmarkComplete
     * @summary Unmark a user paper as complete
     * @request PATCH:/api/v1/user-paper/{id}/uncomplete
     */
    userPaperControllerUnmarkComplete: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<UserPaperResponseDto, void>({
        path: `/api/v1/user-paper/${id}/uncomplete`,
        method: "PATCH",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags UserPaper
     * @name UserPaperControllerAddMinutes
     * @summary Add minutes to the aggregated paper recording
     * @request POST:/api/v1/user-paper/{id}/recordings
     */
    userPaperControllerAddMinutes: (
      id: string,
      data: AddMinutesRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<UserPaperResponseDto, void>({
        path: `/api/v1/user-paper/${id}/recordings`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Statistics
     * @name StatisticsControllerGetReadingRecording
     * @summary Get the reading recording statistics
     * @request GET:/api/v1/statistics/reading-recording
     */
    statisticsControllerGetReadingRecording: (
      data: ReadingRecordingRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<ReadingRecordingResponseDto, any>({
        path: `/api/v1/statistics/reading-recording`,
        method: "GET",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Statistics
     * @name StatisticsControllerGetReadingRecordingToday
     * @summary Get the reading recording statistics for today
     * @request GET:/api/v1/statistics/reading-recording/today
     */
    statisticsControllerGetReadingRecordingToday: (
      params: RequestParams = {},
    ) =>
      this.request<ReadingRecordingResponseDto, any>({
        path: `/api/v1/statistics/reading-recording/today`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Statistics
     * @name StatisticsControllerGetReadingRecordingWeek
     * @summary Get the reading recording statistics for this week
     * @request GET:/api/v1/statistics/reading-recording/week
     */
    statisticsControllerGetReadingRecordingWeek: (params: RequestParams = {}) =>
      this.request<ReadingRecordingResponseDto, any>({
        path: `/api/v1/statistics/reading-recording/week`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Statistics
     * @name StatisticsControllerGetReadingRecordingDetail
     * @summary Get the detailed reading recording statistics
     * @request GET:/api/v1/statistics/reading-recording/detail
     */
    statisticsControllerGetReadingRecordingDetail: (
      data: ReadingRecordingDetailRequestDto,
      params: RequestParams = {},
    ) =>
      this.request<ReadingRecordingDetailResponseDto, any>({
        path: `/api/v1/statistics/reading-recording/detail`,
        method: "GET",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Statistics
     * @name StatisticsControllerGetReadingRecordingDetailToday
     * @summary Get the detailed reading recording statistics for today
     * @request GET:/api/v1/statistics/reading-recording/detail/today
     */
    statisticsControllerGetReadingRecordingDetailToday: (
      params: RequestParams = {},
    ) =>
      this.request<ReadingRecordingDetailResponseDto, any>({
        path: `/api/v1/statistics/reading-recording/detail/today`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Statistics
     * @name StatisticsControllerGetReadingRecordingDetailWeek
     * @summary Get the detailed reading recording statistics for this week
     * @request GET:/api/v1/statistics/reading-recording/detail/week
     */
    statisticsControllerGetReadingRecordingDetailWeek: (
      params: RequestParams = {},
    ) =>
      this.request<ReadingRecordingDetailResponseDto, any>({
        path: `/api/v1/statistics/reading-recording/detail/week`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Statistics
     * @name StatisticsControllerGetCourseRecordingDetail
     * @summary Get the detailed course recording statistics by user course id
     * @request GET:/api/v1/statistics/course-recording/{id}/detail
     */
    statisticsControllerGetCourseRecordingDetail: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<CourseRecordingDetailResponseDto, any>({
        path: `/api/v1/statistics/course-recording/${id}/detail`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
}
