use std::io::{self, Write};
use std::thread;
use std::time::Duration;

fn main() {
    let mut s = String::new();

    for _ in 0..10 {
        s.push('=');
        print!("\r{}", s);
        io::stdout().flush().unwrap();
        thread::sleep(Duration::from_millis(300));
    }

    println!();
}
