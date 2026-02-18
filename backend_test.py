import requests
import sys
import json
from datetime import datetime

class BhawaniMobileAPITester:
    def __init__(self, base_url="https://gadget-hub-216.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            
            if success:
                self.log_test(name, True)
                try:
                    return True, response.json()
                except:
                    return True, response.text
            else:
                self.log_test(name, False, f"Expected {expected_status}, got {response.status_code}. Response: {response.text[:200]}")
                return False, {}

        except Exception as e:
            self.log_test(name, False, f"Request failed: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API Endpoint", "GET", "", 200)

    def test_seed_data(self):
        """Seed database with initial data"""
        return self.run_test("Seed Database", "POST", "seed-data", 200)

    def test_get_all_products(self):
        """Test GET /api/products - fetch all products"""
        success, response = self.run_test("Get All Products", "GET", "products", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} products")
            return True, response
        return False, []

    def test_get_products_by_brand(self):
        """Test GET /api/products with brand filter"""
        # Test with Apple brand
        success, response = self.run_test("Get Products by Brand (Apple)", "GET", "products", 200, params={"brand": "Apple"})
        if success and isinstance(response, list):
            apple_products = [p for p in response if p.get('brand') == 'Apple']
            if len(apple_products) > 0:
                print(f"   Found {len(apple_products)} Apple products")
                return True, response
            else:
                self.log_test("Brand Filter Validation", False, "No Apple products found in filtered results")
                return False, []
        return False, []

    def test_get_products_by_search(self):
        """Test GET /api/products with search filter"""
        success, response = self.run_test("Get Products by Search (iPhone)", "GET", "products", 200, params={"search": "iPhone"})
        if success and isinstance(response, list):
            iphone_products = [p for p in response if 'iPhone' in p.get('name', '')]
            if len(iphone_products) > 0:
                print(f"   Found {len(iphone_products)} iPhone products")
                return True, response
            else:
                self.log_test("Search Filter Validation", False, "No iPhone products found in search results")
                return False, []
        return False, []

    def test_get_single_product(self, product_id="1"):
        """Test GET /api/products/:id - fetch single product"""
        success, response = self.run_test(f"Get Single Product (ID: {product_id})", "GET", f"products/{product_id}", 200)
        if success and isinstance(response, dict) and response.get('id') == product_id:
            print(f"   Product: {response.get('name', 'Unknown')} by {response.get('brand', 'Unknown')}")
            return True, response
        return False, {}

    def test_get_product_not_found(self):
        """Test GET /api/products/:id with invalid ID"""
        return self.run_test("Get Product Not Found", "GET", "products/invalid-id", 404)

    def test_get_offers(self):
        """Test GET /api/offers - fetch all special offers"""
        success, response = self.run_test("Get Special Offers", "GET", "offers", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} special offers")
            return True, response
        return False, []

    def test_submit_contact_inquiry(self):
        """Test POST /api/contact - submit contact form"""
        contact_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "+91 9876543210",
            "message": "This is a test inquiry from automated testing."
        }
        
        success, response = self.run_test("Submit Contact Inquiry", "POST", "contact", 200, data=contact_data)
        if success and isinstance(response, dict):
            inquiry_id = response.get('data', {}).get('inquiryId')
            if inquiry_id:
                print(f"   Created inquiry with ID: {inquiry_id}")
                return True, inquiry_id
        return False, None

    def test_get_contact_inquiries(self):
        """Test GET /api/contact - fetch contact inquiries"""
        success, response = self.run_test("Get Contact Inquiries", "GET", "contact", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} contact inquiries")
            return True, response
        return False, []

    def test_contact_inquiry_validation(self):
        """Test contact form validation"""
        # Test with missing required fields
        invalid_data = {
            "name": "",
            "email": "invalid-email",
            "message": ""
        }
        
        success, response = self.run_test("Contact Form Validation", "POST", "contact", 422, data=invalid_data)
        return success, response

    def run_comprehensive_tests(self):
        """Run all backend API tests"""
        print("🚀 Starting Bhawani Mobile Center API Tests")
        print("=" * 60)
        
        # Test basic connectivity
        print("\n📡 Testing API Connectivity...")
        self.test_root_endpoint()
        
        # Seed data first
        print("\n🌱 Seeding Database...")
        self.test_seed_data()
        
        # Test product endpoints
        print("\n📱 Testing Product APIs...")
        products_success, all_products = self.test_get_all_products()
        
        if products_success and len(all_products) > 0:
            # Test filtering
            self.test_get_products_by_brand()
            self.test_get_products_by_search()
            
            # Test single product with first product ID
            first_product_id = all_products[0].get('id')
            if first_product_id:
                self.test_get_single_product(first_product_id)
        
        # Test error handling
        self.test_get_product_not_found()
        
        # Test offers
        print("\n🎯 Testing Special Offers API...")
        self.test_get_offers()
        
        # Test contact functionality
        print("\n📞 Testing Contact APIs...")
        inquiry_success, inquiry_id = self.test_submit_contact_inquiry()
        self.test_get_contact_inquiries()
        
        # Test validation
        print("\n✅ Testing Input Validation...")
        self.test_contact_inquiry_validation()
        
        # Print summary
        print("\n" + "=" * 60)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed! Backend API is working correctly.")
            return True
        else:
            print("⚠️  Some tests failed. Check the details above.")
            failed_tests = [t for t in self.test_results if not t['success']]
            print("\nFailed Tests:")
            for test in failed_tests:
                print(f"  - {test['test']}: {test['details']}")
            return False

def main():
    """Main test execution"""
    tester = BhawaniMobileAPITester()
    success = tester.run_comprehensive_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())