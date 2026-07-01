import {
  endpoints,
  profileEndpoints,
  studentEndpoints,
  courseEndpoints,
  ratingsEndpoints,
  categories,
  catalogData,
  contactusEndpoint,
  settingsEndpoints,
} from "./apis"

const BASE = process.env.REACT_APP_BACKEND_URL || "http://localhost:4000/api/v1"

describe("API endpoint constants", () => {
  // Auth endpoints
  it("constructs auth endpoints with the correct base URL", () => {
    expect(endpoints.SENDOTP_API).toBe(`${BASE}/auth/sendotp`)
    expect(endpoints.SIGNUP_API).toBe(`${BASE}/auth/signup`)
    expect(endpoints.LOGIN_API).toBe(`${BASE}/auth/login`)
    expect(endpoints.RESETPASSTOKEN_API).toBe(`${BASE}/auth/reset-password-token`)
    expect(endpoints.RESETPASSWORD_API).toBe(`${BASE}/auth/reset-password`)
  })

  // Profile endpoints
  it("constructs profile endpoints correctly", () => {
    expect(profileEndpoints.GET_USER_DETAILS_API).toBe(`${BASE}/profile/getUserDetails`)
    expect(profileEndpoints.GET_USER_ENROLLED_COURSES_API).toBe(`${BASE}/profile/getEnrolledCourses`)
    expect(profileEndpoints.GET_INSTRUCTOR_DATA_API).toBe(`${BASE}/profile/instructorDashboard`)
  })

  // Payment endpoints
  it("constructs payment endpoints correctly", () => {
    expect(studentEndpoints.COURSE_PAYMENT_API).toBe(`${BASE}/payment/capturePayment`)
    expect(studentEndpoints.COURSE_VERIFY_API).toBe(`${BASE}/payment/verifyPayment`)
    expect(studentEndpoints.SEND_PAYMENT_SUCCESS_EMAIL_API).toBe(`${BASE}/payment/sendPaymentSuccessEmail`)
  })

  // Course endpoints
  it("constructs course endpoints correctly", () => {
    expect(courseEndpoints.GET_ALL_COURSE_API).toBe(`${BASE}/course/getAllCourses`)
    expect(courseEndpoints.CREATE_COURSE_API).toBe(`${BASE}/course/createCourse`)
    expect(courseEndpoints.DELETE_COURSE_API).toBe(`${BASE}/course/deleteCourse`)
    expect(courseEndpoints.LECTURE_COMPLETION_API).toBe(`${BASE}/course/updateCourseProgress`)
  })

  // Ratings
  it("constructs ratings endpoint correctly", () => {
    expect(ratingsEndpoints.REVIEWS_DETAILS_API).toBe(`${BASE}/course/getReviews`)
  })

  // Categories
  it("constructs categories endpoint correctly", () => {
    expect(categories.CATEGORIES_API).toBe(`${BASE}/course/showAllCategories`)
  })

  // Catalog
  it("constructs catalog endpoint correctly", () => {
    expect(catalogData.CATALOGPAGEDATA_API).toBe(`${BASE}/course/getCategoryPageDetails`)
  })

  // Contact us
  it("constructs contact endpoint correctly", () => {
    expect(contactusEndpoint.CONTACT_US_API).toBe(`${BASE}/reach/contact`)
  })

  // Settings
  it("constructs settings endpoints correctly", () => {
    expect(settingsEndpoints.UPDATE_DISPLAY_PICTURE_API).toBe(`${BASE}/profile/updateDisplayPicture`)
    expect(settingsEndpoints.UPDATE_PROFILE_API).toBe(`${BASE}/profile/updateProfile`)
    expect(settingsEndpoints.CHANGE_PASSWORD_API).toBe(`${BASE}/auth/changepassword`)
    expect(settingsEndpoints.DELETE_PROFILE_API).toBe(`${BASE}/profile/deleteProfile`)
  })

  // BASE_URL sanity
  it("all endpoints start with the base URL", () => {
    const allEndpoints = [
      ...Object.values(endpoints),
      ...Object.values(profileEndpoints),
      ...Object.values(studentEndpoints),
      ...Object.values(courseEndpoints),
      ...Object.values(ratingsEndpoints),
      ...Object.values(categories),
      ...Object.values(catalogData),
      ...Object.values(contactusEndpoint),
      ...Object.values(settingsEndpoints),
    ]
    allEndpoints.forEach((url) => {
      expect(url).toEqual(expect.stringContaining(BASE))
    })
  })
})
