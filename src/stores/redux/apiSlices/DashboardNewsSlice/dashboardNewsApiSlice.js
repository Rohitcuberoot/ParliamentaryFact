import { createApi } from '@reduxjs/toolkit/query/react';
import { apiSliceInterceptor } from '../../apiSliceInterceptor';
import dashboardNewsParser from './dashboardNewsParser';

const dashboardNews = createApi({
  reducerPath: 'dashboardNews',
  baseQuery: apiSliceInterceptor.baseQueryWithInterceptor,
  tagTypes: [
    'DASHBOARD_NEWS',
    'HEADER_CATEGORY',
    'FETCH_NEWS_BY_ID',
    'TOP_FIVE_NEWS',
    'LATEST_TOP_NEWS',
    'SEARCH_KEYWORD',
    'CONTACT_US',
    'ADVERTISE_WITH_US',
    'POSTS'
  ],
  endpoints: (qb) => ({
    getDashboardNews: qb.query({

      query: ({
        category,
        limit
      } = {}) => {
        const params = {};
        if(category)params['category'] = category;
        if(limit)params['limit'] = limit;

        return `/fetch_news.php?${encodeURI(new URLSearchParams(params).toString())}`;
      },
      providesTags: ['DASHBOARD_NEWS'],
    }),

    getHeaderCategories: qb.query({

      query: ({
        page,
        pageSize,
      } = {}) => {
        const params = {};
        if (pageSize && page) {
          params['page'] = page + 1;
          params['pageSize'] = pageSize;
        }
       
        return `/fetch_category.php?${new URLSearchParams(params).toString()}`;
      },
      providesTags: ['HEADER_CATEGORY'],
    }),

    getNewsById: qb.query({

      query: ({id,url,sub_category} ) => {
        const params = {};
        if(id)params['id'] = id;
        if(url)params['url'] = url;
        if(sub_category)params['sub_category'] = sub_category;

       
        return `/get_news_by_id.php?${encodeURI(new URLSearchParams(params).toString())}`;
      },
      providesTags: ['FETCH_NEWS_BY_ID'],
    }),

    getTopFiveNews: qb.query({

      query: ({} = {}) => {
        const params = {};

        return `/get_top_news.php?${encodeURI(new URLSearchParams(params).toString())}`;
      },
      providesTags: ['TOP_FIVE_NEWS'],
    }),

      getLatestTopNews: qb.query({

      query: ({} = {}) => {
        const params = {};

        return `/latest_top_news.php?${encodeURI(new URLSearchParams(params).toString())}`;
      },
      providesTags: ['LATEST_TOP_NEWS'],
    }),

    getSearchKeyword: qb.query({

      query: ({keyword}) => {
        const params = {};
        if(keyword)params['keyword'] = keyword;


        return `/news_keyword.php?${encodeURI(new URLSearchParams(params).toString())}`;
      },
      providesTags: ['SEARCH_KEYWORD'],
    }),

    contactUs: qb.mutation({
      query: ({ name, email,phone_number,organization, message }) => ({
        url: '/contact_api.php',
        method: 'POST',
        body: {
          name,
          email,
          phone_number,
          organization,
          message,
        },
      }),
      invalidatesTags: ['CONTACT_US'], // Invalidate cache for CONTACT_US
    }),
    advertiseWithUs: qb.mutation({
      query: ({ name, email,phone_number,organization }) => ({
        url: '/advertise_contact_api.php',
        method: 'POST',
        body: {
          name,
          email,
          phone_number,
          organization,
          
        },
      }),
      invalidatesTags: ['ADVERTISE_WITH_US'], // Invalidate cache for CONTACT_US
    }),

    getPosts: qb.query({
      query: ({} = {}) => {
        const params = {};
        const rawEndpoint =
          import.meta.env.VITE_POSTS_ENDPOINT || 'get_posts.php';

        if (/^https?:\/\//i.test(rawEndpoint)) {
          const qs = new URLSearchParams(params).toString();
          return `${rawEndpoint}${qs ? `${rawEndpoint.includes('?') ? '&' : '?'}${encodeURI(qs)}` : ''}`;
        }

        // Guard against accidentally pointing to admin HTML pages.
        const endpoint = /(^|\/|\\)\.\.(\/|\\)admin(\/|\\)/i.test(rawEndpoint) ||
          /(^|\/)admin(\/|\\)/i.test(rawEndpoint) ||
          /add_infographics\.php$/i.test(rawEndpoint)
          ? 'get_posts.php'
          : rawEndpoint;
        const qs = new URLSearchParams(params).toString();
        return `/${endpoint}${qs ? `?${encodeURI(qs)}` : ''}`;
      },
      providesTags: ['POSTS'],
    }),
  }),
});


export const dashboardNewsApiReducer = dashboardNews.reducer;

export const dashboardNewsApiAction = {
  middleware: dashboardNews.middleware,
  reducerPath: dashboardNews.reducerPath,
  getDashboardNews: dashboardNews.useGetDashboardNewsQuery,
  getHeaderCategories: dashboardNews.useGetHeaderCategoriesQuery,
  getNewsById: dashboardNews.useGetNewsByIdQuery,
  getTopFiveNews: dashboardNews.useGetTopFiveNewsQuery,
  getLatestTopNews: dashboardNews.useGetLatestTopNewsQuery,
  getSearchKeyword: dashboardNews.useGetSearchKeywordQuery,
  getPosts: dashboardNews.useGetPostsQuery,
  contactUs : dashboardNews.useContactUsMutation,
  advertiseWithUs : dashboardNews.useAdvertiseWithUsMutation
};

export default dashboardNews;
