import axios from 'axios';

type Options = {
	onSuccess?: (data: any) => void;
	onError?: (error: Error) => void;
};

// const accessToken = localStorage.getItem('accessToken');


export const get = async (url: string, options: Options = {}) => {
	// const xTenant = process.env.X_TENANT
	try {
		// const requestOptions: any = {
		// 	headers: {
		// 		'Content-Type': 'application/json',
		// 		'Authorization': `Bearer ${localStorage.getItem('accessToken') && localStorage.getItem('accessToken')}`,
		// 		//  Accept: 'application/json',
		// 		// 'Access-Control-Allow-Origin': '*',
		// 		// 'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept',
		// 	},
		// };
		let res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}${url}`);
		res = await res.json();
		options.onSuccess && options.onSuccess(res); // pass res.data or res
		return res; // return res or res.data
	} catch (error) {
		// TODO: error logger or alternative
		// * logs will be on terminal if it's used inside a server component, and on console otherwise
	
	}
};


// export const get = async (url: string, options: Options = {}) => {
//     try {
//         const requestOptions: any = {
//             headers: new Headers({
//                 'Content-Type': 'application/json',
//                 'Authorization': `Bearer ${accessToken ? accessToken : localStorage.getItem('accessToken')}`,
//             }),
//         };
//         let res = await fetch(`${baseUrl}${url}`, requestOptions);
//         res = await res.json();
//         options.onSuccess && options.onSuccess(res);
//         return res;
//     } catch (error) {
//         console.log('err from get fun', error);
//     }
// };


export const post = async (url: string, payload: {}) => {
	try {
		// const requestOptions = {
		// 	// 'Access-Control-Allow-Origin': '*',
		// 	method: 'POST',
		// 	headers: {
		// 		'Content-Type': 'application/json',
		// 		// Accept: 'application/json',
		// 		// 'X-Tenant': xTenant,
		// 		// 'Access-Control-Allow-Origin': '*',
		// 		// 'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept',
		// 	},
		// 	// 'X-Tenant': xTenant,
		// 	body: JSON.stringify(payload),
		// };
		// console.log("headers : ",requestOptions.headers);
		
		const response = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}${url}`);
		if (response.status === 404) {
			throw new Error('Api not found');
		} else if (response.status === 500) {
			throw new Error('Server error');
		} else if (!response.ok) {
			const data = await response.json();
			throw new Error(`${data?.message}`);
		}
		const data = await response.json();
		return Promise.resolve(data);
	} catch (error) {
		// TODO: error logger or alternative
		// * logs will be on terminal if it's used inside a server component, and on console otherwise
		
		return Promise.reject(error);
	}
};

let accessToken: string | null ;

if (typeof window !== 'undefined') {
		//@ts-ignore
	accessToken = localStorage?.getItem('accessToken');
}
  //@ts-ignore
// TODO: get base and xTenant from env
export const http = axios.create({
	baseURL: process.env.NEXT_PUBLIC_BASEURL,
	headers: {
		//@ts-ignore
		// Authorization: `Bearer ${accessToken}`,
		'Content-Type': 'application/json',
	},
});

export const http2 = axios.create({
	baseURL: process.env.NEXT_PUBLIC_BASEURL,
	headers: {
		//@ts-ignore
		// Authorization: `Bearer ${accessToken}`,
		'Content-Type': 'multipart/form-data',
	},
});
http.interceptors.request.use(
	(config) => {
		//@ts-ignore
		// config.headers.Authorization = `Bearer ${accessToken}`;
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);
http2.interceptors.request.use(
	(config) => {
		//@ts-ignore
		// config.headers.Authorization = `Bearer ${accessToken}`;
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);
export const PUT = async (URI: string, payload?: any) => {
	try {
		const res = await http.put(URI, payload);
		return res.data.data;
	} catch (error) {
		return handleError(error);
	}
};

export const POST = async (URI: string, payload?: any) => {
	try {
		const res = await http.post(URI, payload);
		return res.data.data;
	} catch (error) {
		return handleError(error);
	}
};

export const GET = async (URI: string, payload?: any) => {
	try {
		const res = await http.get(URI, { params: payload });
		return res.data.data;
	} catch (error) {
		return handleError(error);
	}
};

export const DELETE = async (URI: string, payload?: any) => {
	try {
		const res = await http.delete(URI, { params: payload });
		return res.data;
	} catch (error) {
		return handleError(error);
	}
};

export const PATCH = async (URI: string, payload?: any) => {
	try {
		const res = await http.patch(URI, { params: payload });
		return res.data.data;
	} catch (error) {
		return handleError(error);
	}
};

export const handleError = (error: any) => {
	
	return Promise.reject(error);
};

export const setTokenInHeaders = () => {
		//@ts-ignore
	const token = localStorage.getItem('accessToken');
	if (token) http.defaults.headers.common['Authorization'] = `Bearer ${token}`;
	if (token) http2.defaults.headers.common['Authorization'] = `Bearer ${token}`;
	else delete http.defaults.headers.common['Authorization'];
};
