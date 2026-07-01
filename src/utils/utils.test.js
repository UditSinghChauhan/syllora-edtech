import GetAvgRating from "./avgRating"
import { formattedDate } from "./dateFormatter"
import { ACCOUNT_TYPE, COURSE_STATUS } from "./constants"

// --------------- GetAvgRating ---------------

describe("GetAvgRating", () => {
  it("returns 0 for an empty array", () => {
    expect(GetAvgRating([])).toBe(0)
  })

  it("returns 0 for undefined input", () => {
    expect(GetAvgRating(undefined)).toBeFalsy()
  })

  it("returns 0 for null input", () => {
    expect(GetAvgRating(null)).toBeFalsy()
  })

  it("calculates correct average for multiple ratings", () => {
    const ratings = [{ rating: 4 }, { rating: 5 }, { rating: 3 }]
    expect(GetAvgRating(ratings)).toBe(4)
  })

  it("rounds to one decimal place", () => {
    const ratings = [{ rating: 4 }, { rating: 5 }, { rating: 4 }]
    expect(GetAvgRating(ratings)).toBe(4.3)
  })

  it("handles a single rating", () => {
    expect(GetAvgRating([{ rating: 5 }])).toBe(5)
    expect(GetAvgRating([{ rating: 1 }])).toBe(1)
  })

  it("handles all identical ratings", () => {
    const ratings = [{ rating: 3 }, { rating: 3 }, { rating: 3 }]
    expect(GetAvgRating(ratings)).toBe(3)
  })
})

// --------------- formattedDate ---------------

describe("formattedDate", () => {
  it("formats an ISO date string for UI display", () => {
    expect(formattedDate("2026-03-31T00:00:00.000Z")).toBe("March 31, 2026")
  })

  it("formats another date correctly", () => {
    expect(formattedDate("2025-01-15T12:00:00.000Z")).toBe("January 15, 2025")
  })

  it("handles a Date object", () => {
    const result = formattedDate(new Date("2024-12-25"))
    expect(result).toContain("2024")
    expect(result).toContain("December")
  })
})

// --------------- constants ---------------

describe("constants", () => {
  it("ACCOUNT_TYPE has expected roles", () => {
    expect(ACCOUNT_TYPE.STUDENT).toBe("Student")
    expect(ACCOUNT_TYPE.INSTRUCTOR).toBe("Instructor")
    expect(ACCOUNT_TYPE.ADMIN).toBe("Admin")
  })

  it("COURSE_STATUS has expected values", () => {
    expect(COURSE_STATUS.DRAFT).toBe("Draft")
    expect(COURSE_STATUS.PUBLISHED).toBe("Published")
  })
})
