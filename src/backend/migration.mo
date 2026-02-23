import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  type Brand = {
    id : Nat;
    name : Text;
  };

  type EmptyActor = {
    brands : Map.Map<Nat, Brand>;
    nextBrandId : Nat;
  };

  // Migration function called by the main actor via the with-clause
  public func run(old : EmptyActor) : EmptyActor {
    let brands = Map.empty<Nat, Brand>();
    brands.add(1, { id = 1; name = "Xiaomi" });
    brands.add(2, { id = 2; name = "Poco" });
    brands.add(3, { id = 3; name = "Motorola" });
    brands.add(4, { id = 4; name = "OnePlus" });
    brands.add(5, { id = 5; name = "Realme" });
    brands.add(6, { id = 6; name = "Nothing" });
    brands.add(7, { id = 7; name = "Infinix" });
    brands.add(8, { id = 8; name = "Oppo" });
    brands.add(9, { id = 9; name = "Samsung" });
    brands.add(10, { id = 10; name = "Vivo" });
    { old with brands; nextBrandId = 11 };
  };
};

